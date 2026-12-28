"""Paints what was made in Blender (tools/blend/atelier.py) and writes the model of the game: a thing, or a body with our skeleton.

    python tools/blend/bake.py <folder with .npz> [name ...] [--out DIR] [--jobs 4] [--sheet 512] [--press 82,60,60]          SISTERS = where the sister repos are (cloth, bark and stone come from there)

How big and how hard pressed the pictures are: in the recipe, sheet=256 | 384 | 512 | 768 | 1024 (or out=, the older word; a thing has 512, a body 1024) and press=(colour, creases, roughness), the quality of the
WebP out of 100; --sheet and --press say it for all of a call. The model is born packed (tools/forge/glb.py). Creases at 60 weigh half of what they do at 82 and are .6 of a degree further off on top of the 3 that any WebP costs.

Every part lies on one sheet; its stuff is laid on from three sides, or along the part where it knows its own length; a finer surface under it becomes light and shade (normal map); then the same coat as
every borrowed monster has (tools/borrow/monsters.py): lightness of our own, relief, land, blood. A body's weights: a part hangs on its bone, or, where it says nothing, on the bones it lies by."""
import os, sys, math, ast
os.environ.setdefault('OPENBLAS_NUM_THREADS', '1')                          # several bodies are baked side by side: threads that wait for each other cost a third of the time
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from PIL import Image
import intake as I, monsters, far
from monsters import FG, coat, raster, spread, look_up, EXT
from tools.forge.sdf import noise_points
from finish import levels
from vale import STUFF, TEX
import wildbook, valebook                                                 # they bring their own stuffs into STUFF
P2 = EXT + '/bm/assets/game/tex/p2/p2_'; OWN = os.path.join(ROOT, 'tools', 'blend', 'tex') + '/'; one = (1, 1, 1)
# a stuff: picture (or a colour), metres to a tile, tint, roughness, metal
STUFF.update(
    straw=(OWN + 'straw_c.webp', 1.7, (1.16, 1.06, .90), .93, 0), thatch=(OWN + 'straw_c.webp', 2.6, (1.0, .93, .82), .95, 0), stalk=((.60, .47, .235), 1, one, .9, 0), ear=((.66, .485, .215), 1, one, .9, 0), band=((.40, .30, .145), 1, one, .95, 0), husk=((.74, .66, .47), 1, one, .95, 0), wheat=((.80, .60, .36), 1, one, .92, 0),
    beam=(P2 + 'adzed_beam_c.webp', 1.1, (.86, .80, .74), .88, 0), grey=(P2 + 'adzed_beam_c.webp', 1.1, (.80, .84, .88), .92, 0), planks=(P2 + 'tar_boards_c.webp', 1.4, (1.0, .88, .76), .9, 0), oak=(P2 + 'oak_planks_c.webp', 1.2, (.9, .84, .78), .88, 0),
    rope=(P2 + 'hessian_c.webp', .16, (1.05, .92, .70), .95, 0), twine=((.12, .085, .06), 1, one, .95, 0), sack=(P2 + 'hessian_c.webp', .62, (1.12, .98, .78), .95, 0), burlap=(P2 + 'hessian_c.webp', .55, (.80, .66, .50), .95, 0), dark=(P2 + 'wool_blanket_c.webp', .8, (.62, .56, .54), .95, 0), brown=(P2 + 'wool_blanket_c.webp', 1.1, (1.0, .80, .60), .95, 0), blue=(P2 + 'hessian_c.webp', .5, (.36, .43, .52), .95, 0), brocade=(P2 + 'thorn_brocade_c.webp', .5, (.92, .80, .76), .85, 0), white=(P2 + 'hessian_c.webp', .34, (1.40, 1.36, 1.24), .92, 0), black=((.035, .032, .036), 1, one, .8, 0),
    feather=(OWN + 'feather_c.webp', .30, (.9, .95, 1.1), .55, 0), quill=((.05, .052, .062), 1, one, .5, 0), rust=(P2 + 'heavy_rust_c.webp', .8, (1.25, 1.0, .82), .72, .45), blade=((.42, .42, .43), 1, one, .42, .85), clod=(TEX + 'dirt_2_c.webp', 1.2, (.42, .36, .32), .96, 0), pitch=(P2 + 'wool_blanket_c.webp', .8, (.20, .20, .235), .9, 0), poppy=((.55, .035, .025), 1, one, .7, 0), rook=((.045, .046, .058), 1, one, .45, 0), eggs=((.34, .42, .40), 1, one, .5, 0), beak=((.62, .40, .16), 1, one, .5, 0), corneye=((.62, .50, .20), 1, one, .25, 0), turnip=((.60, .47, .40), 1, one, .6, 0), pulp=((1., .50, .13), 1, one, .6, 0), ember=((1., .34, .06), 1, one, .6, 0), flesh=(OWN + 'skin_c.webp', .85, one, .62, 0), hide=(OWN + 'leather_c.webp', .55, (1.25, 1.2, 1.15), .72, 0), boots=(OWN + 'leather_c.webp', .5, (.62, .60, .58), .66, 0), veil=(OWN + 'veil_c.webp', .8, one, .9, 0), gut=((.42, .06, .05), 1, one, .35, 0))
CLOTH = {'sack': 1., 'burlap': 1., 'dark': 1.1, 'brown': 1.1, 'blue': 1., 'brocade': .9, 'white': .8, 'pitch': 1.1, 'veil': .55, 'hide': .7, 'madder': 1., 'dun': 1., 'weeds': 1.1, 'habit': .45, 'inked': .55, 'oldlinen': .45}      # what hangs in folds, and how much
STUFF.update(pit=((.030, .024, .022), 1, one, 1., 0), tooth=((.52, .44, .28), 1, one, .45, 0), nail=((.30, .24, .17), 1, one, .5, 0), pallor=(OWN + 'skin_c.webp', .85, (.72, .82, .84), .66, 0), madder=(P2 + 'wool_blanket_c.webp', .9, (.92, .46, .38), .95, 0), dun=(P2 + 'wool_blanket_c.webp', 1., (.98, .86, .70), .95, 0), weeds=(P2 + 'wool_blanket_c.webp', .8, (.40, .37, .37), .93, 0))
# the Bellfounder's Yard: copper gone green, bronze where hands go, bronze that still runs, the loam it is poured into, black sand, brick
LAID = os.path.join(ROOT, 'assets', 'tex') + '/'
STUFF.update(patina=(OWN + 'patina_c.webp', 1.5, (1.02, .94, .96), .58, .30), greenbell=(OWN + 'patina_c.webp', 2.6, (.98, .97, .97), .60, .28), ropecloth=(P2 + 'hessian_c.webp', .50, (.66, .70, .62), .95, 0), harpgown=(P2 + 'hessian_c.webp', .50, (.37, .40, .36), .95, 0), harplining=(P2 + 'hessian_c.webp', .50, (.13, .14, .125), .97, 0), hoodskin=(OWN + 'leather_c.webp', .42, (.74, .62, .52), .82, 0), oldtongue=((.150, .092, .096), 1, one, .55, 0), sole=(OWN + 'skin_c.webp', .60, (.74, .80, .74), .75, 0), stillbronze=((.095, .070, .038), 1, one, .62, .45), copein=((.112, .084, .056), 1, one, .92, 0), copeclay=(P2 + 'heavy_rust_c.webp', .60, (1.30, 1.17, .96), .95, 0), oldsally=(P2 + 'wool_blanket_c.webp', .5, (.36, .13, .115), .95, 0), tarrope=(P2 + 'hessian_c.webp', .16, (.44, .37, .28), .93, 0), wheeloak=(P2 + 'adzed_beam_c.webp', 1.1, (.52, .46, .38), .88, 0), blackiron=((.052, .050, .048), 1, one, .55, .5), yardoak=(P2 + 'adzed_beam_c.webp', 1.1, (.90, .80, .66), .90, 0), sheet=(P2 + 'verdigris_roof_c.webp', 1.5, (.96, .92, .86), .60, .25), bronze=((.47, .325, .135), 1, one, .36, .82), oldbronze=((.265, .185, .095), 1, one, .44, .70), copper=((.52, .25, .13), 1, one, .40, .80), bellin=((.052, .062, .050), 1, one, .8, .2), molten=((1., .68, .26), 1, one, .5, 0), moltenrim=((.78, .34, .08), 1, one, .6, 0), yardbrick=(LAID + 'bellwall_c.webp', 2.7, (1.05, 1.05, 1.02), .92, 0), loam=(LAID + 'bellloam_c.webp', 2.2, (1.02, 1.0, .95), .95, 0), fired=(P2 + 'heavy_rust_c.webp', 1.0, (2.5, 2.35, 1.95), .93, 0), clayskin=(P2 + 'heavy_rust_c.webp', .55, (2.35, 2.05, 1.62), .93, 0), castsand=(LAID + 'bellsand_c.webp', 2.6, (1.25, 1.25, 1.22), .95, 0), slag=(OWN + 'slag_c.webp', .9, (1.1, 1.05, 1.), .70, .15), tallow=((.52, .44, .30), 1, one, .40, 0), waxskin=(OWN + 'skin_c.webp', .85, (1.62, 1.72, 1.62), .36, 0), wire=((.30, .19, .10), 1, one, .45, .75), bellrope=(P2 + 'hessian_c.webp', .16, (.92, .80, .62), .95, 0), sally=(P2 + 'wool_blanket_c.webp', .5, (1.05, .40, .34), .95, 0), apron=(OWN + 'leather_c.webp', .6, (.92, .86, .74), .74, 0))
CLOTH.update(apron=.6, ropecloth=1.0, harpgown=1.0, hoodskin=.5)
STUFF.update(crow=(OWN + 'feather_c.webp', .115, (.64, .67, .76), .42, 0), vane=(OWN + 'vane_c.webp', .30, one, .50, 0), horn=((.30, .27, .235), 1, one, .42, 0), crowseye=((.42, .36, .16), 1, one, .16, 0), raw=((.43, .285, .275), 1, one, .55, 0), gape=((.62, .50, .24), 1, one, .5, 0), throat=((.40, .045, .040), 1, one, .30, 0), fire1=((1., .80, .34), 1, one, .6, 0), fire2=((1., .40, .07), 1, one, .6, 0), fire3=((.42, .07, .02), 1, one, .8, 0))
STUFF.update(barr_lime=(OWN + 'lime_c.webp', 1.3, one, .90, 0), barr_tar=((.060, .060, .068), 1, one, .62, 0), barr_slate=(OWN + 'slate_c.webp', .9, one, .66, 0), barr_blue=(OWN + 'regimental_c.webp', .8, (1.00, 1.07, 1.13), .88, 0), barr_coat=(OWN + 'greatcoat_c.webp', .8, one, .95, 0), barr_brass=((.50, .385, .185), 1, one, .44, .80), barr_iron=((.115, .120, .135), 1, one, .60, .70), barr_steel=((.40, .42, .45), 1, one, .40, .85), barr_ice=((.52, .63, .73), 1, one, .16, 0), barr_snow=((.66, .71, .78), 1, one, .95, 0), barr_stone=(EXT + '/bm/assets/game/tex/granite_1_c.webp', 1.1, (1.10, 1.22, 1.50), .92, 0), barr_brick=(EXT + '/bm/assets/game/tex/ph_soot_brick_c.webp', 1.6, one, .93, 0), barr_wash=(os.path.join(ROOT, 'assets', 'tex', 'whitewash_c.webp'), 3.3, one, .92, 0), barr_canvas=(OWN + 'greatcoat_c.webp', 1.6, (2.5, 2.35, 2.1), .95, 0), barr_door=(OWN + 'lime_c.webp', 1.3, (.36, .43, .56), .93, 0), barr_ink=((.045, .046, .054), 1, one, .85, 0), barr_chalk=((.68, .68, .66), 1, one, .95, 0), barr_pane=((1., .52, .15), 1, one, .30, 0), barr_paper=((.58, .54, .45), 1, one, .95, 0), barr_belt=((.50, .50, .47), 1, one, .86, 0), barr_skin=(OWN + 'skin_c.webp', .85, (.66, .90, 1.10), .66, 0), barr_drill=(OWN + 'linen_c.webp', .7, (.74, .80, .86), .95, 0), barr_linen=(P2 + 'hessian_c.webp', .30, (1.10, 1.14, 1.12), .94, 0), barr_wool=(P2 + 'wool_blanket_c.webp', .9, (1.25, 1.35, 1.40), .96, 0), barr_felt=((.075, .075, .085), 1, one, .92, 0), barr_deal=(P2 + 'adzed_beam_c.webp', 1.1, (.98, 1.18, 1.42), .90, 0)); CLOTH.update(barr_blue=1., barr_coat=1.1, barr_drill=1., barr_linen=.9, barr_wool=1.1)          # the Abandoned Barracks: whitewash, slate, frost, regimental cloth, tarnish
STUFF.update(barr_tr_drab=(OWN + 'greatcoat_c.webp', .8, (1.75, 1.62, 1.38), .95, 0), barr_tr_faded=(OWN + 'regimental_c.webp', .8, (1.00, 1.00, .96), .92, 0), barr_tr_brass=((.215, .165, .088), 1, one, .54, .70), barr_tr_boot=((.115, .080, .054), 1, one, .93, 0), barr_tr_plate=((.180, .206, .262), 1, one, .52, .78), barr_tr_slag=((.235, .215, .195), 1, one, .62, .60), barr_tr_apron=(OWN + 'leather_c.webp', .8, (.82, 1.05, 1.45), .60, 0), barr_tr_shirt=(OWN + 'greatcoat_c.webp', 1.2, (2.25, 2.20, 2.08), .95, 0), barr_tr_lens=((.25, .29, .31), 1, one, .24, .1), barr_tr_hair=((.30, .30, .29), 1, one, .95, 0), barr_tr_wicker=((.215, .200, .175), 1, one, .90, 0))          # its trades: two in one breastplate, and whoever sews
STUFF.update(barr_rk_vane=((.70, .70, .66), 1, one, .92, 0), barr_rk_yew=(P2 + 'adzed_beam_c.webp', .8, (.62, .56, .50), .72, 0), barr_rk_wet=((.075, .070, .078), 1, one, .95, 0), barr_rk_raw=((.20, .030, .024), 1, one, .42, 0), barr_rk_drum=(OWN + 'skin_c.webp', .5, (1.30, 1.42, 1.45), .50, 0), barr_rk_rope=((.30, .27, .20), 1, one, .95, 0), barr_rk_tongue=((.105, .055, .10), 1, one, .34, 0))          # the rank and file: feathers, a yew bow, wet lining, what a tendon looks like, a belly stretched like a drum
STUFF.update(barr_st_sash=(OWN + 'greatcoat_c.webp', .8, (1.42, .25, .22), .80, 0), barr_st_wire=((.44, .345, .175), 1, one, .55, .55), barr_st_hair=((.36, .36, .37), 1, one, .95, 0), barr_st_pale=(OWN + 'skin_c.webp', .6, (1.22, 1.25, 1.14), .74, 0), barr_st_tan=(OWN + 'skin_c.webp', .6, (.92, .74, .60), .76, 0), barr_st_grey=(OWN + 'skin_c.webp', .6, (.60, .76, .92), .72, 0), barr_st_flush=(OWN + 'skin_c.webp', .6, (1.05, .66, .60), .70, 0), barr_st_shell=((.080, .082, .092), 1, one, .46, .75), barr_st_match=((.40, .36, .27), 1, one, .95, 0))          # its staff: a sash, gold wire, a flag of four kinds of skin; grenades and what lights them
STUFF.update(barr_lt_flag=((.215, .170, .135), 1, one, .84, 0), barr_lt_cape=((.052, .062, .092), 1, one, .90, 0)); CLOTH.update(barr_lt_cape=.55)
STUFF.update(barr_mt_brass=((.50, .375, .165), 1, one, .46, .50), barr_mt_ice=((.36, .43, .48), 1, one, .50, 0), barr_mt_hide=(OWN + 'greatcoat_c.webp', 1.5, (.52, .47, .46), .80, 0), barr_mt_blue=(OWN + 'regimental_c.webp', .8, (.48, .66, .88), .88, 0), barr_mt_flayed=(os.path.join(ROOT, 'assets', 'tex', 'flesh_c.webp'), .62, (.40, .56, .50), .62, 0), barr_mt_ash=(P2 + 'adzed_beam_c.webp', 1.1, (.42, .46, .50), .85, 0), barr_mt_wool=(OWN + 'greatcoat_c.webp', .8, (.66, .52, .39), .96, 0), barr_mt_fat=((.42, .36, .27), 1, one, .60, 0), barr_mt_mane=((.070, .066, .074), 1, one, .95, 0), barr_mt_thread=((.56, .53, .45), 1, one, .95, 0), barr_mt_hoof=((.085, .078, .072), 1, one, .55, 0)); CLOTH.update(barr_mt_blue=.6)          # its mounts: a gun that is still polished, a horse that was taken out of its skin and put back
_pic = {}
STUFF.update(mourning=(OWN + 'broadcloth_c.webp', .9, (.39, .42, .36), .80, 0), satin=((.075, .076, .080), 1, one, .34, 0), oxblood=(P2 + 'thorn_brocade_c.webp', .42, (.72, .46, .42), .78, 0), sateen=((.30, .050, .042), 1, one, .60, 0), linen=(OWN + 'linen_c.webp', .8, one, .88, 0), tulle=(OWN + 'linen_c.webp', .8, (.93, .92, .90), .90, 0), ashwool=(OWN + 'broadcloth_c.webp', .9, (.95, .98, 1.02), .88, 0), feedsack=(OWN + 'linen_c.webp', .6, (.82, .72, .56), .90, 0), grainsack=(OWN + 'linen_c.webp', .5, (.66, .56, .40), .95, 0), lining=((.125, .100, .078), 1, one, .95, 0), eyeball=((.62, .56, .40), 1, one, .16, 0), fair=(OWN + 'plait_c.webp', .30, (1.12, 1.12, 1.12), .85, 0), plait=(OWN + 'plait_c.webp', .30, one, .85, 0), pale_ear=((.66, .50, .245), 1, one, .85, 0), ash_pole=(P2 + 'adzed_beam_c.webp', .9, (.92, 1.02, 1.08), .80, 0), iron=((.30, .30, .30), 1, one, .48, .35), honed=((.68, .68, .66), 1, one, .30, .50), gravehand=((.115, .098, .082), 1, one, .72, 0), page=((.60, .52, .38), 1, one, .9, 0), braid=(OWN + 'straw_c.webp', .5, (1.55, 1.52, 1.50), .85, 0))          # the wedding (crow_wedding.py)
STUFF.update(loden=(OWN + 'broadcloth_c.webp', .9, (.96, .93, .84), .78, 0), hatfelt=(OWN + 'broadcloth_c.webp', .7, (.50, .50, .46), .86, 0), rookbill=((.225, .222, .215), 1, one, .40, 0), maw=((.17, .045, .042), 1, one, .35, 0), lawn=(OWN + 'linen_c.webp', .8, (.70, .78, .92), .88, 0), velvet=(OWN + 'broadcloth_c.webp', .6, (.40, .30, .27), .88, 0), crape=((.060, .055, .055), 1, one, .8, 0), scute=((.085, .080, .082), 1, one, .48, 0), brass=((.36, .27, .13), 1, one, .42, .6), russet=(OWN + 'broadcloth_c.webp', .9, (.70, .555, .475), .84, 0), petti=(OWN + 'linen_c.webp', .8, (.44, .40, .36), .92, 0), petti2=(OWN + 'linen_c.webp', .8, (.26, .235, .21), .94, 0), beakbone=((.40, .385, .345), 1, one, .48, 0), nestbed=(OWN + 'straw_c.webp', .5, (.34, .30, .27), .95, 0), twig=((.215, .170, .130), 1, one, .9, 0), twig2=((.130, .100, .080), 1, one, .9, 0), woad=(OWN + 'broadcloth_c.webp', .9, (.46, .545, .68), .84, 0), corn1=((.56, .435, .245), 1, one, .88, 0), corn2=((.445, .345, .20), 1, one, .9, 0), bonnet=(OWN + 'linen_c.webp', .8, (.84, .86, .84), .88, 0), straw_=((.46, .355, .185), 1, one, .92, 0), cutend=((.150, .108, .058), 1, one, .95, 0), ashen=((.345, .325, .285), 1, one, .74, 0))          # the coat, the nurse and the binder (crow_flock.py)
CLOTH.update(loden=.55, hatfelt=.40, lawn=.6, russet=.7, petti=.8, woad=.7, bonnet=.45)
CLOTH.update(mourning=.42, oxblood=.6, linen=.16, tulle=.08, ashwool=.40, feedsack=.30, grainsack=.5)
STUFF.update(rick=(OWN + 'straw_c.webp', .62, (1.06, .98, .86), .88, 0), oldhay=(OWN + 'straw_c.webp', .62, (.66, .66, .68), .89, 0), bindle=(OWN + 'straw_c.webp', .40, (1.12, 1.02, .84), .93, 0), wetstraw=((.150, .030, .022), 1, one, .42, 0), neep=((.50, .43, .30), 1, one, .46, 0), neepmeat=((.17, .095, .040), 1, one, .55, 0), stork=(TEX + 'bark_c.webp', .42, (1.75, 1.48, 1.22), .84, 0), tar=((.055, .046, .040), 1, one, .55, 0), flame=((1., .5, .1), 1, one, .6, 0), cinder=((.040, .034, .032), 1, one, .8, 0), felloe=(P2 + 'adzed_beam_c.webp', .8, (.70, .66, .62), .86, 0), tyre=((.20, .185, .17), 1, one, .46, .75), mown=((.33, .325, .32), 1, one, .36, .85), deadman=(OWN + 'skin_c.webp', .60, (.84, .93, .80), .64, 0), drowned=(OWN + 'skin_c.webp', .60, (.56, .74, .86), .62, 0), skullbone=((.47, .40, .275), 1, one, .60, 0))          # the four who are heaps of something (crow_heaps.py)
CLOTH.update(barr_blue=.50, barr_drill=.30, barr_felt=.35, barr_coat=.45, barr_linen=.25, barr_wool=.35, barr_tr_drab=.40)
from stuffs_crowfield import STUFFS; STUFF.update(STUFFS)
STUFF.update(tarbeam=(P2 + 'adzed_beam_c.webp', 1.1, (.40, .40, .44), .42, 0), tarplank=(P2 + 'tar_boards_c.webp', 1.3, (.60, .59, .64), .44, 0), grist=(TEX + 'granite_1_c.webp', 1.1, (1.30, 1.27, 1.18), .92, 0), flour=((.80, .785, .72), 1, one, .97, 0), trodden=((.60, .585, .54), 1, one, .93, 0), breadcrust=(TEX + 'dirt_2_c.webp', .8, (.92, .70, .52), .80, 0), crumb=((.72, .60, .40), 1, one, .95, 0), dough=(OWN + 'skin_c.webp', .85, (1.10, 1.16, 1.06), .66, 0), eelskin=(OWN + 'skin_c.webp', .6, (.24, .36, .50), .34, 0), eelpale=((.44, .47, .46), 1, one, .38, 0), bile=((1., .82, .16), 1, one, .5, 0), cold=((.16, .55, 1.), 1, one, .4, 0), slime=((.085, .095, .105), 1, one, .30, 0), wetiron=((.125, .108, .095), 1, one, .44, .55), wetstone=(TEX + 'granite_1_c.webp', .9, (.30, .32, .35), .58, 0), offal=((.155, .030, .028), 1, one, .30, 0), wethide=(P2 + 'wool_blanket_c.webp', .8, (.30, .27, .26), .50, 0), oldtooth=((.330, .275, .180), 1, one, .42, 0), gum=((.235, .060, .058), 1, one, .30, 0), eelback=((.060, .070, .058), 1, one, .24, 0))      # Drownmill: black wet oak, millstone, flour, bread, eels
import stuffs_sealed; STUFF.update({k: (STUFF[v[0]][0], *v[1:]) if v[0] in STUFF else v for k, v in stuffs_sealed.STUFFS.items()})
import stuffs_ossuary; STUFF.update(stuffs_ossuary.STUFFS); CLOTH.update(stuffs_ossuary.CLOTHS)          # the Hanging Ossuary
LAY, UPRIGHT = stuffs_ossuary.LAY, stuffs_ossuary.UPRIGHT          # stuffs that are rope wherever they run along a tube: strands, how deep between them; pictures of wood whose grain stands upright (all others lie, as boards and beams want it)
import stuffs_altar; stuffs_altar.lay(STUFF, CLOTH, P2)
def own_stuffs():
    """The stuffs of all other lands, so that none of them has to be written in here: every stuffs_<land>.py beside this file, and every book of its own accord: `STUFFS = dict(xx_bark=(OWN + 'patina_c.webp', 1.2, (.8, .8, .7), .9, 0), xx_wet=('xx_bark', 1.2, one, .3, 0))` and `CLOTHS = dict(xx_veil=.4)` at the edge of
    tools/blend/<land>.py (also LAY and UPRIGHT). A book is only read, not run: these lines may use OWN, P2, TEX, LAID, ROOT, EXT, os and one. A name that is taken already stays what it was, and that is said."""
    import ast, glob; here = os.path.dirname(os.path.abspath(__file__))
    for f in sorted(glob.glob(os.path.join(here, '*.py'))):
        n = os.path.basename(f)[:-3]; t = open(f, encoding='utf8').read()
        if n == 'bake' or n in sys.modules or not any(('\n' + t).find('\n' + w) >= 0 for w in ('STUFFS', 'CLOTHS')): continue
        W = dict(OWN=OWN, P2=P2, TEX=TEX, LAID=LAID, ROOT=ROOT, EXT=EXT, os=os, one=one)
        for q in ast.parse(t).body:
            names = [getattr(x, 'id', '') for x in q.targets] if isinstance(q, ast.Assign) else [getattr(getattr(q.value.func, 'value', 0), 'id', '')] if isinstance(q, ast.Expr) and isinstance(q.value, ast.Call) else []          # STUFFS = ..., or STUFFS.update(...)
            if set(names) & {'STUFFS', 'CLOTHS', 'LAY', 'UPRIGHT'}: exec(compile(ast.Module([q], []), f, 'exec'), W)
        for k, v in W.get('STUFFS', {}).items():
            if k in STUFF: print(f'{n}: there is a stuff called {k} already; it stays as it was', file=sys.stderr); continue
            STUFF[k] = (STUFF[v[0]][0], *v[1:]) if isinstance(v[0], str) and v[0] in STUFF else v
        for k, v in W.get('CLOTHS', {}).items(): CLOTH.setdefault(k, v)
        for have, w in ((LAY, 'LAY'), (UPRIGHT, 'UPRIGHT')):
            if w in W: have.update(W[w])
own_stuffs()
_pic = {}
def given(r):
    """Stuffs a book gives on the spot (quickbody.py, quickbeast.py): recipe key `stuffs`, {name: (like which one of ours, its colour or None, its roughness or None)}. The picture stays, its middle becomes that colour."""
    for n, v in r.pop('stuffs', {}).items():
        if len(v) > 3: STUFF[n] = (STUFF[v[0]][0] if isinstance(v[0], str) and v[0] in STUFF else v[0], *v[1:]); continue          # quickbeast.py: (picture, or a stuff whose picture it takes, metres to a tile, tint, roughness, metal)
        b, c, ro = v; f, tile, tint, rough, metal = STUFF[b]; f, tint = (f, tint) if c is None else (tuple(c), one) if isinstance(f, tuple) else (f, tuple(np.array(c) / pic(f).mean((0, 1)))); STUFF[n] = (f, tile, tint, rough if ro is None else ro, metal)
        for D in (CLOTH, LAY): D.pop(n, None); b in D and D.update({n: D[b]})
def worn(p, nn, s, k):
    """What years do to cloth that somebody was buried in: long folds that fall, small creases across them, a colour the sun has taken out of what stands up and dirt in what lies down."""
    k, wide = k if isinstance(k, tuple) else (k, 1.); n = lambda f, st, sd, kind=0, o=3: noise_points(np.ascontiguousarray(p * np.array(st, float)), kind, float(f), float(sd), o); side = (1 - np.abs(nn[:, 1:2] / (np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9)))[:, 0]
    a = n(6.5, (1, .20, 1), 3) * 1.5 * (.4 + .6 * side); b = n(13, (1, .55, 1), 5) * 1.1; e = np.abs(n(9, (1, .75, 1), 8)) * 2.; f = np.clip(e, 0, .5) * 2 - .75; h = np.clip(a * .75 + b * .55 + f * .42, -1.2, 1.2) * k; big = n(2.6, (1, 1, 1), 11) * 1.6 * wide
    m = np.exp(h * .50 + np.clip(big, -.8, .8) * .26); pale = np.clip(h * .55 + big * .5 - .12, 0, .55); return m, pale
def pic(p):
    if p not in _pic: _pic[p] = np.asarray(Image.open(p).convert('RGB').resize((768, 768), Image.LANCZOS)).astype(np.float32) / 255
    return _pic[p]


DUST = monsters.SKIN['dust']
SHINE = {}                                                                 # stuffs that give light of themselves: how much
def mixed(r):
    """Stuffs a thing brings along (quickthing.py), recipe key `mix`: {name: {pic: 'P2:oak_planks' or None, c: the colour its middle gets, tile: metres, rough, metal, cloth: how much it lies in folds, up: its grain stands, shine: how much light it gives, quiet: how much of the picture's own colours goes, 0 to 1}}. So a land's own colours need no line in here."""
    monsters.SKIN['dust'] = tuple(r.pop('lies', DUST))          # what lies on it in a colour of its own (salt, sand, snow, soot): it falls as dust does
    for n, q in r.pop('mix', {}).items():
        w, _, p = (q['pic'] or '').partition(':'); f = {'P2': P2, 'GAME': P2[:-6], 'TEX': TEX, 'OWN': OWN, 'LAID': LAID}[w] + p + '_c.webp' if w else None; c = np.array(q['c'], float)
        if f and q.get('quiet'):          # the picture's own colours would turn against the new one (red marble made grey is violet in one place and orange in the next): most of them go, its light and dark stay
            k = f + '#quiet'; T = pic(f); m_ = T.mean((0, 1)); lum = np.array([.30, .59, .11]); L = (T @ lum) / max(float(m_ @ lum), 1e-3); _pic.setdefault(k, (m_ * (q['quiet'] * L[..., None] + (1 - q['quiet']) * T / np.maximum(m_, .02))).astype(np.float32)); f = k
        STUFF[n] = (f, q['tile'], tuple(np.clip(c / np.maximum(pic(f).mean((0, 1)), .02), 0, 9)), q['rough'], q['metal']) if f else (tuple(c), q['tile'], one, q['rough'], q['metal'])
        if q.get('cloth'): CLOTH[n] = q['cloth']
        if q.get('up'): UPRIGHT.add(n)
        if q.get('shine'): SHINE[n] = q['shine']


def corners(V, F, hard=.42):
    """Where a surface breaks by more than 65 degrees its points are doubled, so that an edge is an edge. Which old point, the way it looks, triangles."""
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); a = np.linalg.norm(n, axis=1, keepdims=True); u = n / (a + 1e-12); at = F.reshape(-1); who = np.repeat(np.arange(len(F)), 3); o = np.argsort(at, kind='stable'); out = np.zeros(len(at), int); pl, nn = [], []; e = np.flatnonzero(np.diff(at[o])) + 1
    for g in np.split(o, e):
        w = who[g]; m = (u[w] @ u[w].T > hard).astype(float) @ n[w]; m /= np.linalg.norm(m, axis=1, keepdims=True) + 1e-12; L = []
        for i, c in enumerate(g):
            for k in L:
                if nn[k] @ m[i] > .97: out[c] = k; break
            else: out[c] = len(pl); L.append(len(pl)); pl.append(at[c]); nn.append(m[i])
    return np.array(pl), np.array(nn), out.reshape(-1, 3)


def laid(c, d, st, V, F, UV, ps, uv, um, pa, i, m, S):
    """Rope: strands that wind round each other, dark between them, whatever tube it is that wears it. Its picture's numbers are how far round and how far along; three strands go once round in as much as it is round. Gives back the colour, and what lays the same strands into the light."""
    lay = np.array([3 / max(float(d[f'U{j}'][:, 0].max()), 1e-4) if s in LAY and f'U{j}' in d else 0 for j, s in enumerate(st)]); deep = np.array([LAY.get(s, 0) for s in st]); k = lay[ps]; ph = (uv[:, 0] + uv[:, 1]) * k; e1, e2 = V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]; area = np.linalg.norm(np.cross(e1, e2), axis=1).sum() / 2; dot = lambda a, b: (a * b).sum(1)
    q1, q2 = ph[F[:, 1]] - ph[F[:, 0]], ph[F[:, 2]] - ph[F[:, 0]]; a, b, e = dot(e1, e1), dot(e1, e2), dot(e2, e2); t = ((q1 * e - q2 * b)[:, None] * e1 + (q2 * a - q1 * b)[:, None] * e2) / (a * e - b * b + 1e-14)[:, None] * np.sqrt(np.maximum(a * e - b * b, 0))[:, None]; tv = np.zeros_like(V); [np.add.at(tv, F[:, j], t) for j in range(3)]; tv /= np.linalg.norm(tv, axis=1, keepdims=True) + 1e-9
    e1, e2 = V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]; u1, u2 = UV[F[:, 1]] - UV[F[:, 0]], UV[F[:, 2]] - UV[F[:, 0]]; de = u1[:, 0] * u2[:, 1] - u2[:, 0] * u1[:, 1]; w = (e1 * u2[:, 1:] - e2 * u1[:, 1:]) * np.sign(de)[:, None]; tu, sg = np.zeros_like(V), np.zeros(len(V)); [np.add.at(tu, F[:, j], w) for j in range(3)]; [np.add.at(sg, F[:, j], np.sign(de)) for j in range(3)]
    R, _ = raster(UV, F, np.column_stack([tv, tu, np.sign(sg)]).astype(float), S); R = R[i]; k = lay[pa]; g = k > 0; texel = math.sqrt(area / max(m, 1)); fade = np.clip((1 / np.maximum(k, 1e-6) / texel - 1.6) / 2.4, 0, 1) * g * deep[pa]; x = ((um[:, 0] + um[:, 1]) * k) % 1; groove = I.sst(.52, 1., np.abs(x - .5) * 2); hair = np.sin(((um[:, 0] * 5 - um[:, 1] * .9) * k) * math.tau) * np.clip((1 / np.maximum(k, 1e-6) / texel - 9) / 8, 0, 1)
    c = c * (1 + fade * (.16 - .74 * groove + .10 * hair))[:, None]
    def light(h3, nn):
        un = lambda v: v / (np.linalg.norm(v, axis=1, keepdims=True) + 1e-9); gn = un(nn[g]); G = un(R[g, :3]); T = un(R[g, 3:6] - gn * dot(R[g, 3:6], gn)[:, None]); B = np.cross(gn, T) * np.sign(R[g, 6:7]); fn = un(gn - G * (np.cos(math.pi * x[g]) * .95 * fade[g])[:, None]); h3 = h3.copy(); h3[g] = np.column_stack([dot(fn, T), -dot(fn, B), np.clip(dot(fn, gn), .15, 1)]); return h3
    return c, light


PRESS = (82, 60, 60)
def sized(r, kind):
    """--sheet for all of a call, or sheet= in the recipe, said in the words each of the three below knows: a thing and a man have out, a creature S."""
    n = int(os.environ.get('SHEET') or (r.get('sheet', 0) if kind != 'creature' else 0))
    if n: r.update({'S': n, 'sheet': max(1024, n)} if kind == 'creature' else {'out': n} if kind == 'body' else {'out': n, 'S': max(r.get('S', 1024), n)})
def pressed(T, r):
    """How hard each picture is pressed: PRESS, or press= of the recipe, or --press; web= is a lid on all of them."""
    q = dict(zip(('base', 'normal', 'orm'), [int(x) for x in os.environ['PRESS'].split(',')] if os.environ.get('PRESS') else r.get('press') or PRESS)); return {k: (im, min(q.get(k, was), r.get('web', 99))) for k, (im, was) in T.items()}


def sheets(d, S, room=1.):
    """All parts on one sheet: points, normals, picture, triangles, which part, and the three pictures (colour, roughness and metal, light)."""
    import xatlas; from scipy.spatial import cKDTree
    n = int(d['n']); st = [str(s) for s in d['stuff']]; names = list(dict.fromkeys(st)); VV, NN, FF, ps, uv, o = [], [], [], [], [], 0
    like = {i: int(d[f'L{i}']) for i in range(n) if f'L{i}' in d}; src = {}
    for i in range(n):
        if i in like: continue
        V, F = d[f'V{i}'].astype(float), d[f'F{i}'].astype(int); a = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1); F = F[a > 1e-10]
        if not len(F): continue
        k, N, F = corners(V, F, .15 if f'X{i}' in d else -.2 if st[i] in LAY and f'U{i}' in d else .42); U = d[f'U{i}'] if f'U{i}' in d else None; VV.append(V[k]); NN.append(N); FF.append(F + o); ps.append(np.full(len(k), i)); src[i] = k; uv.append(np.column_stack([U[k], np.ones(len(k))]) if U is not None else np.zeros((len(k), 3))); o += len(k)
    V, N, F, ps, uv, kk = map(np.concatenate, (VV, NN, FF, ps, uv, list(src.values()))); at = xatlas.Atlas(); at.add_mesh(V.astype(np.float32), F.astype(np.uint32), N.astype(np.float32)); po = xatlas.PackOptions(); po.resolution = int(S * room); po.padding = 2; po.bilinear = True; co = xatlas.ChartOptions(); co.max_cost = 6.; co.max_iterations = 2; at.generate(co, po); vm, F, UV = at[0]; w, h = at.width, at.height; UV = UV * [w, h] / max(w, h) * room if w != h else UV * room
    V, N, ps, uv, kk, F, UV = V[vm], N[vm], ps[vm], uv[vm], kk[vm], F.astype(int), UV.astype(float); A, m = raster(UV, F, np.column_stack([V, N, ps, uv]).astype(float), S); i = np.where(m); p, nn, pa, um = A[i][:, :3], A[i][:, 3:6], np.round(A[i][:, 6]).astype(int), A[i][:, 7:]; w3 = np.abs(nn) ** 5; w3 /= w3.sum(1, keepdims=True) + 1e-9; c = np.zeros((len(p), 3), np.float32); ro, me = np.zeros(len(p)), np.zeros(len(p)); sid = np.array([names.index(s) for s in st])[pa]; h3 = np.zeros((len(p), 3), np.float32); h3[:, 2] = 1; shade = np.ones(len(p))
    pg = np.random.default_rng(7).normal(1, .07, (n, 1)) * (1 + np.random.default_rng(8).normal(0, .018, (n, 3)))                     # no two boards, straws or stitches quite the same
    for k, s in enumerate(names):
        f, tile, tint, rough, metal = STUFF[s]; g = sid == k
        if not g.any(): continue
        if isinstance(f, tuple): z = np.array(f) * (1 + (.05 if s == 'flour' else .42) * noise_points(np.ascontiguousarray(p[g] * 14), 0, 1., float(k), 3))[:, None]
        else: T = pic(f); x = p[g] / tile; wa = w3[g]; z = sum(look_up(T, a, b) * wa[:, j:j + 1] for j, (a, b) in enumerate(((x[:, 2], -x[:, 1]), (x[:, 0], x[:, 2]), (x[:, 0], -x[:, 1])))); own = um[g][:, 2] > .5; e = look_up(T, um[g][:, int(s in UPRIGHT)] / tile, um[g][:, 1 - int(s in UPRIGHT)] / tile); z = np.where(own[:, None], e, z) * np.array(tint)
        if s in CLOTH: v, pale = worn(p[g], nn[g], s, CLOTH[s]); z = z * v[:, None]; z = z * (1 - pale[:, None]) + (z.mean(1, keepdims=True) * np.array([1.16, 1.04, .86])) * pale[:, None]
        c[g] = z; ro[g] = rough; me[g] = metal
    c = c * pg[pa]
    if set(LAY) & set(st): c, twine = laid(c, d, st, V, F, UV, ps, uv, um, pa, i, len(p), S)
    if 'neep' in names:                                                    # a turnip, by how high it is on it (its picture's first number: 0 the root, 1 the crown): soil, dirty cream with rings, then the purple that has seen the sun
        g = sid == names.index('neep'); h, q = um[g][:, 0], np.ascontiguousarray(p[g]); ns_ = lambda f, k, o=3: noise_points(np.ascontiguousarray(q * f), 0, 1., float(k), o); a = h + .10 * ns_(9, 3) + .06 * ns_(34, 4) + .07 * noise_points(np.ascontiguousarray(q * [46, 7, 46]), 0, 1., 21., 2); w = np.clip((a - .57) / .10, 0, 1)[:, None]; z = np.array((.60, .50, .31)) * (1 + .28 * ns_(12, 5) + .16 * ns_(60, 6))[:, None]; z = z * (1 - w) + np.array((.115, .046, .078)) * (1 + .7 * np.clip(ns_(16, 7), -.6, 1))[:, None] * w; d_ = np.clip(1.25 - np.abs((h * 21 + .9 * ns_(7, 8)) % 1 - .5) / .10, 0, 1) * np.clip(ns_(10, 9) + .5, 0, 1); z = z * (1 - .30 * d_)[:, None]; e = np.clip((.30 - a) / .22, 0, 1)[:, None] * .85; z = z * (1 - e) + np.array((.105, .075, .050)) * e; r_ = np.clip(ns_(8, 11) * 2 - .55, 0, 1)[:, None] * .75; c[g] = z * (1 - r_) + np.array((.20, .125, .065)) * r_; ro[g] = .46 + .25 * e[:, 0] + .2 * r_[:, 0]
    ax = int(np.argmax(np.ptp(p, axis=0))) if len(p) else 0; od = np.argsort(p[:, ax]) if len(d['spots']) else None; along = p[od, ax] if len(d['spots']) else None      # points in a row along the body: a spot looks only at its own stretch (453 spots: 45 s before, 1 s now)
    for q in d['spots']:
        a, b, r, col, k, rough = q[:3], q[3:6], q[6], q[7:10], q[10], q[11]; l = b - a; lo, hi = np.minimum(a, b) - r * 1.6, np.maximum(a, b) + r * 1.6; g = od[np.searchsorted(along, lo[ax]):np.searchsorted(along, hi[ax], 'right')]; g = g[((p[g] >= lo) & (p[g] <= hi)).all(1)]; t = np.clip((p[g] - a) @ l / (l @ l + 1e-9), 0, 1); dist = np.linalg.norm(p[g] - a - t[:, None] * l, axis=1); u = dist < r * 1.6; g, dist = g[u], dist[u]
        if not len(g): continue
        z = dist / r + .34 * noise_points(np.ascontiguousarray(p[g] / r * 1.3), 0, 1., 3., 3); w = np.clip((1.05 - z) / .30, 0, 1) * k; c[g] = c[g] * (1 - w[:, None]) + col * w[:, None]; ro[g] = ro[g] * (1 - w) + rough * w
    # what burns: light that lies in the paint. d['lights']: (where, how far, how much), a fire inside something, on whatever looks towards it; a flame is hottest at its root (its picture's first number: 0 root, 1 tip), a cinder in its cracks
    if 'lights' in d or ({'flame', 'cinder', 'molten'} | set(SHINE)) & set(names):
        fire = lambda t: np.column_stack([np.interp(t, (0, .12, .30, .55, .80, 1.), v) for v in ((0, .16, .62, .96, 1., 1.), (0, .008, .125, .42, .70, .88), (0, .0, .010, .055, .20, .46))]); E = np.zeros((len(p), 3)); n1_ = nn / (np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9)
        for q in d['lights'] if 'lights' in d else (): v = q[:3] - p; l = np.linalg.norm(v, axis=1); E = np.maximum(E, fire(np.clip(q[4] * np.clip((v * n1_).sum(1) / (l + 1e-9) * 1.15 + .10, 0, 1) / (1 + 2.2 * (l / q[3]) ** 2), 0, 1)) * ((l < q[3] * 2.2) & (pa >= q[5]) & (pa < q[6]))[:, None])
        if 'flame' in names: g = sid == names.index('flame'); t = 1 - um[g][:, 0] + .10 * noise_points(np.ascontiguousarray(p[g] * 30), 0, 1., 5., 2); f = fire(np.clip(t, .02, 1)); E[g] = f; c[g] = f * .8 + .02
        if 'cinder' in names: g = sid == names.index('cinder'); v = np.abs(noise_points(np.ascontiguousarray(p[g] * 21), 0, 1., 6., 2)); hot = np.clip(noise_points(np.ascontiguousarray(p[g] * 7), 0, 1., 9., 2) * 1.6 + .55, 0, 1); f = fire(np.clip(1.05 - v / .16, 0, 1) * hot); E[g] = np.maximum(E[g] * .8, f)
        for w in set(names) & set(SHINE): g = sid == names.index(w); E[g] = np.maximum(E[g], np.clip(c[g] * SHINE[w] * 1.25, 0, 1))
        if 'molten' in names:                                              # bronze that has been poured, by how hot it is (its picture's first number: 0 has set, 1 the middle): pale, gold, orange, dark red, and then a black skin that breaks open again
            g = sid == names.index('molten'); q = np.ascontiguousarray(p[g]); N_ = lambda f, k, o=3: noise_points(q * f, 0, 1., float(k), o); t = np.clip(um[g][:, 0] + .17 * N_(6, 3) + .07 * N_(23, 4), 0, 1); w = np.clip((.46 - t) / .12, 0, 1); v = np.clip(1 - np.abs(N_(15, 8, 2)) / .07, 0, 1) * np.clip(t * 3.2, 0, 1); t = t * (1 - w) + .50 * v * w
            f = np.column_stack([np.interp(t, (0, .14, .30, .48, .66, .84, 1.), z) for z in ((0, .12, .50, .88, 1., 1., 1.), (0, .010, .085, .32, .56, .74, .87), (0, .0, .004, .030, .115, .30, .56))]); E[g] = f; c[g] = np.array((.060, .050, .045)) * (1 + .4 * N_(30, 12))[:, None] * w[:, None] + f * .62 * (1 - .6 * w)[:, None]; ro[g] = .42 + .4 * w
        B_ = np.zeros((S, S, 3), np.float32); B_[i] = E; d['burns'] = spread(B_, m)
    # the finer surface: nearest place on it, seen from the picture's own directions
    Tn = None
    if set(LAY) & set(st): h3 = twine(h3, nn)
    for j in range(n):
        if f'X{j}' not in d: continue
        g = pa == j
        if not g.any(): continue
        if Tn is None:
            e1, e2 = V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]; u1, u2 = UV[F[:, 1]] - UV[F[:, 0]], UV[F[:, 2]] - UV[F[:, 0]]; de = u1[:, 0] * u2[:, 1] - u2[:, 0] * u1[:, 1]; t = (e1 * u2[:, 1:] - e2 * u1[:, 1:]) * np.sign(de)[:, None]; tv = np.zeros_like(V); [np.add.at(tv, F[:, a], t) for a in range(3)]; tv = tv - N * (tv * N).sum(1, keepdims=True); tv /= np.linalg.norm(tv, axis=1, keepdims=True) + 1e-9; sg = np.zeros(len(V)); [np.add.at(sg, F[:, a], np.sign(de)) for a in range(3)]; R, _ = raster(UV, F, np.column_stack([tv, np.sign(sg)]).astype(float), S); Tn = R[i]
        X, Y = d[f'X{j}'], d[f'Y{j}']; dd, q = cKDTree(X).query(p[g], k=3, workers=4); w = 1 / (dd + 1e-4); fn = (Y[q] * w[..., None]).sum(1); fn /= np.linalg.norm(fn, axis=1, keepdims=True) + 1e-9; gn = nn[g] / (np.linalg.norm(nn[g], axis=1, keepdims=True) + 1e-9); T = Tn[g][:, :3]; T = T - gn * (T * gn).sum(1, keepdims=True); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; B = np.cross(gn, T) * np.sign(Tn[g][:, 3:4]); h3[g] = np.column_stack([(fn * T).sum(1), -(fn * B).sum(1), np.clip((fn * gn).sum(1), .15, 1)])
    if like:
        VV, NN, UU, FF, PP = [V], [N], [UV], [F], [ps]; o = len(V); first = ps[F[:, 0]]
        for ii, j in like.items():
            u = np.flatnonzero(ps == j); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); R = d[f'R{ii}']; VV.append(d[f'V{ii}'].astype(float)[kk[u]]); NN.append(N[u] @ R.T); UU.append(UV[u]); FF.append(mp[F[first == j]] + o); PP.append(np.full(len(u), ii)); o += len(u)
        V, N, UV, F, ps = map(np.concatenate, (VV, NN, UU, FF, PP)); N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)
    h3 /= np.linalg.norm(h3, axis=1, keepdims=True); base, orm, H = np.zeros((S, S, 3), np.float32), np.zeros((S, S, 3), np.float32), np.full((S, S, 3), .5, np.float32); H[..., 2] = 1; orm[...] = (1, .85, 0); base[i] = np.clip(c, 0, 1); orm[i] = np.column_stack([np.ones(len(p)), ro, me]); H[i] = h3 * .5 + .5; return V, N, UV, F, ps, (spread(base, m), spread(orm, m), spread(H, m))


def said(d, V, ps):
    """What the parts say of themselves for the coarser levels (atelier.Thing.far; far.py), point by point; None if none says anything."""
    from scipy.spatial import cKDTree; n = int(d['n'])
    if not any(f'Z{i}' in d or f'K{i}' in d for i in range(n)): return None
    say = np.full(len(V), far.ALL)
    for i in range(n):
        m = ps == i
        if f'Z{i}' in d: say[m] = far.saying(str(d[f'Z{i}']))
        if f'K{i}' in d and m.any(): say[m] |= far.DEAR * d[f'K{i}'][cKDTree(d[f'V{i}']).query(V[m])[1]]
    return say
def shut(V, N, F, s, say):
    """How shut in every point is, of a model in which something else stands in at a distance: each only among what is drawn together with it."""
    a = np.ones(len(V)); q = np.bitwise_and.reduce(say[F], axis=1)
    for b in (far.MID | far.FAR, far.NEAR): f = F[(q & b) > 0]; u = np.unique(f); mp = np.zeros(len(V), int); mp[u] = np.arange(len(u)); a[u] = I.ambient(V[u], N[u], mp[f], s)
    return a
def loose(d, tris):
    """What a stuff made of blades may lose at a distance: whole blades, never halves of them."""
def rounded(V, F, ps, whole, keeps):
    """Far levels in which some parts (whole: their numbers) stay as they are: a heap of flour thinned like a beam is a paving stone."""
    w = np.isin(ps[F[:, 0]], whole); A, B = F[~w], F[w]; G, R = levels(V, A, keeps); out, at, n, was = [], [], 0, None
    for a, k in R:
        if (a, k) == was: at.append(list(at[-1])); continue
        q = np.concatenate([G[a // 3:(a + k) // 3], B]); at.append([n, 3 * len(q)]); n += 3 * len(q); out.append(q); was = (a, k)
    return np.concatenate(out), at
def prop(name, d, r):
    mixed(r); S = r.get('S', 1024); V, N, UV, F, ps, sh = sheets(d, S); lo, hi = V.min(0), V.max(0); h = hi[1] - lo[1]; s = r.get('scale') or max(.7, h / 1.9); q = {'sat': .9, 'hue': (one, 0), 'blood': .12, **r, **({'burns': d['burns']} if 'burns' in d else {})}; n = len(V); T, ao = coat(V, N, UV, F, np.ones((n, 1)), np.zeros(n), ['root'], {'root': np.zeros(3)}, s, sh, q, r.get('out', 512)); T = pressed(T, r); F, L = rounded(V, F, ps, r['whole'], r.get('keeps', (.45, .18))) if r.get('whole') else levels(V, F, r.get('keeps', (.45, .18)))
    I.write(name, V, N, UV, F, np.ones((n, 1)), ['root'], {'root': np.zeros(3)}, T, height=round(float(h), 3), parents={'root': None}, ao=ao, lods=L, leafy=r.get('leafy', 0), two=r.get('two', 1), kind=r.get('kind', 'prop'), box=[[round(float(x), 3) for x in lo], [round(float(x), 3) for x in hi]]); return f'{name}: {[l[1] // 3 for l in L]} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB, {np.round(hi - lo, 2)} m'


BONES = {'hips': 'spine', 'spine': 'chest', 'chest': 'neck', 'neck': 'head', 'clav': 'arm', 'arm': 'fore', 'fore': 'hand', 'thigh': 'shin', 'shin': 'foot'}
def by_bones(V, at, bn, s):
    """Weights of a skin that says nothing: how near each bone is, sharply."""
    D = np.full((len(V), len(bn)), 9.)
    for b in list(I.TREE):
        q = b[-1] if b[-1] in 'LR' else ''; k = b[:-1] if q else b; nx = BONES.get(k); a = at[b]; e = at.get(nx + q) if nx else None
        if k == 'head': e = a + [0, .22 * s, 0]
        if k == 'hand': e = at['tip' + q]
        if k == 'foot': e = a + [0, -.05 * s, .14 * s]
        if k == 'chest': e = at['neck']
        D[:, bn.index(b)] = I.seg(V, a, e)[0]
    for b in ('clavL', 'clavR'): D[:, bn.index(b)] *= 1.25
    W = 1 / (D / s + .012) ** 5; W[:, [bn.index(b) for b in bn if b not in I.TREE]] = 0; W[W < W.max(1, keepdims=True) * .06] = 0; return W / W.sum(1, keepdims=True)


def body(name, d, r):
    # r['more']: bones a man has not got, for what hangs on him (name: whose child it is); where they are says T.at
    S = int(r.get('out', 1024)); at = {str(b): p.astype(float) for b, p in zip(d['joints'], d['jp'])}; s = at['neck'][1] / 1.5
    for q in 'LR':
        v = at['hand' + q] - at['fore' + q]; v = v / np.linalg.norm(v); at.setdefault('fing' + q, at['hand' + q] + v * .10 * s); at.setdefault('tip' + q, at['hand' + q] + v * .15 * s)
    V, N, UV, F, ps, sh = sheets(d, S); more = {str(b): str(k) or None for b, k in zip(d['mb'], d['mk'])} if 'mb' in d else {}; at.update({b: p.astype(float) for b, p in zip(more, d['mp'])} if more else {}); long = r.get('more') or {}; more.update({b: q[0] for b, q in long.items()}); at.update({b: np.array(q[1], float) for b, q in long.items()}); kin = {**I.PLANTREE, **more}; bn = list(I.PLAN) + list(more); W = np.zeros((len(V), len(bn))); own = np.zeros(len(V), bool); free = np.zeros(len(V), bool); much = np.ones(len(V)); bone = [str(b).replace('fing', 'hand').rstrip('!') if r.get('fingers', 1) else str(b).rstrip('!') for b in d['bone']]; held = np.isin(ps, [i for i in range(int(d['n'])) if str(d['bone'][i]).endswith('!')]); kind = np.zeros(len(V))          # 'handR!': what a hand holds, as stiff as it is, however far it reaches
    from scipy.spatial import cKDTree
    for i in range(int(d['n'])):
        m = ps == i
        if not m.any(): continue
        if '+' in bone[i]:                                                # 'chest+trap+gut1': only these, by the weights that came along (a column for each) or by how near each is. long: bones of which one knows where they end (altarfolk.py: limbs)
            c = bone[i].split('+'); j = [bn.index(b) for b in c]; own[m] = any(b in more for b in c)
            if f'W{i}' in d: _, k = cKDTree(d[f'V{i}']).query(V[m]); w = d[f'W{i}'][k]
            else: w = 1 / (np.column_stack([I.seg(V[m], at[b], long[b][2] if b in long else at[next((x for x in c if kin.get(x) == b), 'tip' + b[-1] if b[:-1] == 'hand' else b)] + 1e-4)[0] for b in c]) / s + .012) ** 5; w[w < w.max(1, keepdims=True) * .06] = 0
            W[np.ix_(np.where(m)[0], j)] = w / np.maximum(w.sum(1, keepdims=True), 1e-9); continue
        elif f'W{i}' in d: q = d[f'W{i}']; _, j = cKDTree(d[f'V{i}']).query(V[m]); names = [str(x) for x in d[f'N{i}']] if f'N{i}' in d else [str(x) for x in d['wn']] if 'wn' in d else list(I.TREE) + (list(more) if q.shape[1] > len(I.TREE) else []); assert q.shape[1] == len(names); W[np.ix_(np.where(m)[0], [bn.index(x) for x in names])] = q[j]; own[m] = q.shape[1] > len(I.TREE) or f'N{i}' in d
        elif bone[i] == '' or bone[i] == '*': W[m] = by_bones(V[m], at, bn, s)
        elif '>' in bone[i]:                                              # 'chest>hips': from one bone to the other, along the way between them
            a, b = bone[i].split('>'); k = I.sst(.15, .85, np.clip((V[m] - at[a]) @ (at[b] - at[a]) / ((at[b] - at[a]) @ (at[b] - at[a])), 0, 1)); W[m, bn.index(a)] = 1 - k; W[m, bn.index(b)] = k
        else: W[m, bn.index(bone[i])] = 1; own[m] = bone[i] in more or bone[i][:2] == 'sk'
        free[m] = f'H{i}' in d or bone[i][:2] == 'sk'
        if np.size(d.get(f'H{i}', 0)) > 1: much[m] = d[f'H{i}'][j]          # the rest of it goes with the leg beside it
        kind[m] = 0 if bone[i] in ('', '*') else .6
    assert (W.sum(1) > 1e-6).all(), 'no bone: ' + str({(str(d['stuff'][i]), bone[i]) for i in ps[W.sum(1) < 1e-6]})
    if r.get('fingers', 1): H = W[held].copy(); W[held] = 0; I.fingers(V, bn, at, W); W[held] = H
    W[np.isnan(W)] = 0
    cl = np.zeros(len(V))
    if r.get('skirt', 1): u = np.flatnonzero(~own); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); w = W[u]; cl[u] = I.skirt(V[u], bn, at, w, s, mp[F[(~own)[F].all(1)]], free[u])[0]; W[u] = W[u] * (1 - much[u])[:, None] + w * much[u][:, None]          # what hangs on bones of its own is nobody's skirt; nor is a chain that a book has hung on the skirt's own bones (sk3a, sk3b, sk3c)
    if cl.mean() < .012 and not W[own][:, [i for i, b in enumerate(bn) if b[:2] == 'sk']].any(): keep = [i for i, b in enumerate(bn) if not b.startswith('sk')]; W = W[:, keep]; bn = [bn[i] for i in keep]
    lost = W.sum(1) < 1e-6; W[lost, bn.index('hips')] = 1; W /= W.sum(1, keepdims=True); q = {'sat': .66, 'hue': (one, 0), 'blood': .5, 'land': ('mud', .13), **r, **({'burns': d['burns']} if 'burns' in d else {})}; say = said(d, V, ps); q.update({} if say is None else {'ao': shut(V, N, F, s, say)}); T, ao = coat(V, N, UV, F, W, kind, bn, at, s, sh, q, S); F, L = far.levels(V, F, say=say); pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}
    part = lambda b: part(more[b]) if b in more else 'arm' + b[-1] if b in I.FINGERS else I.REG(b)
    I.write(name, V, N, UV, F, W, bn, at, pressed(T, r), points=pts, height=round(float(r.get('height') or at['head'][1] + .2 * s), 3), parents={**I.PLANTREE, **more}, ao=ao, lods=L, **({} if say is None else {'told': 1}), regions_of={**{b: 'arm' + b[-1] for b in I.FINGERS}, **{b: 'arm' + k[-1] for b, k in more.items() if k and k[:-1] == 'hand'}, **{b: part(b) for b in long}}, cloth=round(float(cl.mean()), 3), neck=round(float(at['neck'][1]), 3)); return f'{name}: {[l[1] // 3 for l in L]} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB, cloth {cl.mean():.2f}'


def creature(name, d, r):
    """A body that is not a man's: its bones, whose child each is and where the last ones end are in the file (atelier.Thing: at, kin, rig, tips). A part hangs on one bone, on two ('a>b'), or, with '*', on those it lies by. Recipe: S, how big its sheet goes into the game (768 for a foe of a quick place), and web, how finely it is packed (82); stuffs, colours mixed on the spot: {name: (picture, a stuff whose picture it takes, or a colour, metres to a tile, tint, roughness, metal)}."""
    mixed(r); S = int(r.get('sheet', r.get('out', 1024))); monsters.S = S; bn = [str(b) for b in d['joints']]; at = {b: p.astype(float) for b, p in zip(bn, d['jp'])}; kin = {b: str(k) or None for b, k in zip(bn, d['kin'])}; tips = {str(b): p.astype(float) for b, p in zip(d['tn'], d['tp'])}; V, N, UV, F, ps, sh = sheets(d, S); W = np.zeros((len(V), len(bn))); kind = np.zeros(len(V)); s = r.get('scale') or max(at[b][1] for b in bn) / 1.0
    kid = {b: next((c for c in bn if kin[c] == b), None) for b in bn}
    for i in range(int(d['n'])):
        m = ps == i; b = str(d['bone'][i])
        if not m.any(): continue
        if f'W{i}' in d: from scipy.spatial import cKDTree; q = d[f'W{i}']; names = [str(x) for x in d[f'N{i}']] if f'N{i}' in d else bn if q.shape[1] == len(bn) else list(I.TREE); W[np.ix_(np.where(m)[0], [bn.index(x) for x in names])] = q[cKDTree(d[f'V{i}']).query(V[m])[1]]          # weights of its own, one column for each bone; what a man wears (wear.py) knows only the bones of a man
        elif b in ('', '*'): D = np.column_stack([I.seg(V[m], at[q], tips.get(q, at[kid[q]] if kid[q] else at[q] + [0, .01, 0]))[0] for q in bn]); w = 1 / (D / s + .012) ** 5; w[w < w.max(1, keepdims=True) * .06] = 0; W[m] = w / w.sum(1, keepdims=True)
        elif '>' in b: a, e = b.split('>'); k = I.sst(.15, .85, np.clip((V[m] - at[a]) @ (at[e] - at[a]) / ((at[e] - at[a]) @ (at[e] - at[a])), 0, 1)); W[m, bn.index(a)] = 1 - k; W[m, bn.index(e)] = k
        else: W[m, bn.index(b)] = 1
        kind[m] = 0 if b in ('', '*') else .6
    def reg(b):
        q = b[-1]
        if q in 'LR' and b[:-1] in ('clav', 'arm', 'fore', 'hand', 'paw'): return 'arm' + q
        if q in 'LR' and b[:-1] in ('thigh', 'shin', 'hock', 'foot'): return 'leg' + q
        return 'head' if b[:3] in ('hea', 'jaw', 'ear') or b == 'neck2' else 'torso'
    q = {'sat': .66, 'hue': (one, 0), 'blood': .4, 'land': ('mud', .12), **r, **({'burns': d['burns']} if 'burns' in d else {})}; say = said(d, V, ps); q.update({} if say is None else {'ao': shut(V, N, F, s, say)}); T, ao = coat(V, N, UV, F, W, kind, bn, {'chest': at['breast'] if 'breast' in at else at[bn[0]], **at}, s, sh, q, int(q.get('S', S))); T = pressed(T, r); F, L = far.levels(V, F, say=say); h = float(r.get('height') or V[:, 1].max())
    I.write(name, V, N, UV, F, W, bn, at, T, points={k: (b, np.array(p)) for k, (b, p) in r.get('points', {}).items()}, height=round(h, 3), parents=kin, ao=ao, lods=L, **({} if say is None else {'told': 1}), regions_of={b: reg(b) for b in bn}, rig=str(d['rig']), tips={b: [round(float(x), 5) for x in tips[b] - at[b]] for b in tips}); return f'{name}: {[l[1] // 3 for l in L]} triangles, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB, {len(bn)} bones of its own'


def sane(n, d, r, tris=150000, far=30., cells=1.2e8):
    """Refuses, before anything is reckoned, what would eat the machine: far too many triangles, a stray vertex, or a scale much too small for the length of the body. The grid that says how shut in a point is (intake.ambient) has cells of a fiftieth of the scale: a rope of four metres whose highest bone lies 5 cm up asks for 3.7 thousand million of them, 30 GB."""
    P = [d[f'V{i}'] for i in range(int(d['n'])) if len(d[f'V{i}'])]; lo, hi = np.min([v.min(0) for v in P], 0), np.max([v.max(0) for v in P], 0); m = sum(len(d[f'F{i}']) for i in range(int(d['n']))); box = hi - lo
    if not (np.isfinite(lo).all() and np.isfinite(hi).all()): raise ValueError(f'{n}: a vertex that is no number')
    if m > tris: raise ValueError(f'{n}: {m} triangles, more than {tris}')
    if box.max() > far: raise ValueError(f'{n}: {np.round(box, 1).tolist()} m, more than {far:.0f} m: a stray vertex?')
    if 'kin' in d or 'joints' in d:
        s = (r.get('scale') or float(d['jp'][:, 1].max())) if 'kin' in d else float(d['jp'][[str(b) for b in d['joints']].index('neck'), 1]) / 1.5; c = float(np.prod((box + .6) / (.02 * max(s, 1e-4))))
        if c > cells: raise ValueError(f'{n}: a grid of {c / 1e6:.0f} million cells: scale {s:.3f} is much too small for a body of {box.max():.1f} m; give its recipe a scale (about a sixth of its length)')
def job(f, out=None):
    if out: FG.OUT = out
    d = dict(np.load(f, allow_pickle=False)); r = ast.literal_eval(str(d['recipe'])); given(r); n = os.path.basename(f)[:-4]; sane(n, d, r); make = creature if 'kin' in d else body if 'joints' in d else prop; sized(r, make.__name__); return make(n, d, r)
if __name__ == '__main__':
    a = sys.argv[1:]; J = 4; out = None
    for k in ('--sheet', '--press'):
        if k in a: i = a.index(k); os.environ[k[2:].upper()] = a[i + 1]; del a[i:i + 2]          # the helpers of the pool hear it too
    for k in ('--out', '--jobs'):
        if k in a: i = a.index(k); v = a[i + 1]; del a[i:i + 2]; out, J = (os.path.abspath(v), J) if k == '--out' else (out, int(v))
    D = a[0]; L = [os.path.join(D, n + '.npz') for n in (a[1:] or sorted(x[:-4] for x in os.listdir(D) if x.endswith('.npz')))]
    if len(L) == 1: print(job(L[0], out))
    else:
        from concurrent.futures import ProcessPoolExecutor, as_completed
        with ProcessPoolExecutor(min(J, len(L))) as ex:
            for q in as_completed(D := {ex.submit(job, f, out): f for f in L}): print(q.result() if not q.exception() else ('BROKE', os.path.basename(D[q]), repr(q.exception())[:400]), flush=True)
    if out is None:                                                       # which way up its relief is, at once: a model that is only looked at after a second command has been forgotten is lit inside out, patch by patch
        import subprocess, tempfile, time, zlib
        lock = os.path.join(tempfile.gettempdir(), 'relief_%08x' % zlib.crc32(ROOT.encode())); t0 = time.time()
        while True:
            try: os.mkdir(lock); break
            except FileExistsError:
                if time.time() - t0 > 240: break
                time.sleep(.5)
        try: print(subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'forge', 'relief.py'), '--add', *[os.path.basename(f)[:-4] for f in L]], capture_output=True, text=True).stdout.strip()[:90])
        finally: os.path.isdir(lock) and os.rmdir(lock)
