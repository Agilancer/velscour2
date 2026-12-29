# Round 2, Critic 1: Viktor Kovalenko (sculpt, rig, deformation, grip, clipping)

Seen for every hero: `twenty`, `move`, `peace`, with enlarged crops of hands, armpits and the blows. Skeleton check (`skins.txt`): 47 bones, no vertex without weight, for all but the Ninja (51 bones). **Relief / normal orientation: not verified** (`relief.txt` says the libraries are missing). A pass needs 8.5 or more and no CRITICAL. "Not verifiable" means the pictures have only one angle of that moment.

## Paladin

- **Score:** 8.7 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | mace hand, `handR`/`foreR` | near "right hand", "his right": pommel lies a finger's breadth off the chest strap; from "his right" and "front left" the mace head stands exactly behind or beside the face | turn the forearm 8-10 degrees outward so that the head clears the ear and the pommel clears the strap |
| MINOR, POSE/RIG | cast, right arm | `move` cast 0.53-0.73: the mace head lies on the mantle at the right shoulder and stays there for a quarter second | lift the mace head 10 cm off the shoulder in the follow-through |
| MINOR, POSE/RIG | run, shield | `move` run front 0.29-0.41: shield swings edge-on to the front, its face disappears | cut the yaw swing of `foreL` by a third |
| MINOR, MODEL | baldric | "back left", near "left, behind": the strap ends in the air above the cloak at the right shoulder, a cut stub | leave, or sink the end into the hood next time the mesh is opened |

- **Single highest-impact fix:** open the mace arm outward by about 10 degrees.

## Ranger

- **Score:** 7.3 / 10
- **Verdict:** REJECT, REWORK REQUIRED

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| CRITICAL, POSE/RIG | bow, lower limb, `handL` | "his left", "back left", "his right", "back left, game": the lower limb enters the skirt at the left hip, runs through the body region and cloak, and its tip with the string sticks out of the back of the cloak. It is so in all eight idle moments and stands behind her in "his right" too | roll and pitch `handL` until the bow lies outside the hip: lower tip down and forward of the left knee, string toward the forearm; test the segment grip-to-tip against hip, thigh and cloak |
| MAJOR, POSE/RIG | the same in the walk | `move` walk and walk back, all ten columns: tip and string come out through the hem of the cloak | the same wrist offset in the walk; the run already carries the bow outside |
| MINOR, POSE/RIG | bow at the game angle | "front, game", "front left, game": the bow is a short hook in front of the shins, the string crosses the belt; class reads by the quiver only | solved by the same change, if the bow then stands steeper |
| MINOR, POSE/RIG | right hand | near "right hand": wrist bent inward, fingers pressed to a wedge pointing at the crotch | neutral wrist, fingers relaxed, thumb forward |
| MINOR, MODEL | clothes | brown on brown under the green; body and belt gear melt at phone size | raise the light value of the bare forearms and bracers |

- **Single highest-impact fix:** take the lower bow limb out of the hip and cloak, in the stand and in the walk.

## Barbarian

- **Score:** 8.2 / 10
- **Verdict:** REJECT, REWORK REQUIRED

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MAJOR, MODEL (weights; can be hidden by POSE) | left rear armpit | near "left, behind" and "back left": a square flap of bare skin with a hard corner stands out of the back of the upper arm and lies over the leather vest | move the weights of those few vertices from `armL` to `clavL`/chest, or push them under the vest; a pose cure is 6-8 degrees less backward pull of the upper arm |
| MINOR, POSE/RIG | both fists | "from above", near "left hand": fingers lie flat and side by side along the haft at the narrow neck behind the fur grip, not closed round it | curl the fingers 15-20 degrees more, thumb across |
| MINOR, POSE/RIG | elbows | "back", "from above": both elbows equally bent and equally wide, two brackets | lower one axe by 10 cm so that the arms differ |
| MINOR, POSE/RIG | front silhouette | 100 px silhouettes, front and "front, game": axes pointing at the viewer shrink to pegs. This is the owner's rule (axes straight ahead), noted, not counted | none asked |

- **Single highest-impact fix:** tuck the skin flap at the left rear armpit under the vest.

## Monk

- **Score:** 8.7 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | staff arm, `armR` | "front", "back right", "from above": the arm reaches out almost straight, the staff stands a forearm too far from him | bring the staff 10-12 cm closer, bend the elbow 15 degrees more |
| MINOR, POSE/RIG | book against chest | "his left", "from above": the back edge of the book touches the robe | 2 cm forward |
| MINOR, POSE/RIG | swing1 0.28 | the lotus head comes to rest in front of the belly and overlaps the sash; contact with the robe not verifiable from this one angle | end the arc a hand's breadth farther out |
| MINOR, POSE/RIG | swing2 0.38, cast 0.31-0.40 | the butt of the staff vanishes at the right hip; not verifiable whether beside or inside | check from behind, turn the butt outward |

- **Single highest-impact fix:** staff closer, elbow softer.

## Necromancer

- **Score:** 8.5 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | skull, `foreL` | "front left", "half high", "low", "front, game" and its silhouette: the brown skull lies on the brown strips of the chest or hip and is lost; only the green eyes tell | carry the hand 10-12 cm farther to his left at the same height, elbow at the ribs |
| MINOR, POSE/RIG | left wrist | "his left": the wrist is bent back to nearly a right angle, a waiter's hand | 20 degrees less extension, the rest from the forearm |
| MINOR, MODEL | textures | near views: white and tan speckle all over cloak, boots and bracers, reads as noise | no remodel; lower the contrast of the speckle |
| MINOR, MODEL | rest silhouette | game-angle silhouettes 1 and 6: a ragged blob; the pale head alone gives the facing | none in pose beyond the first line |

- **Single highest-impact fix:** the skull out of the torso silhouette.

## Gunner

- **Score:** 8.7 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | left pistol in the walk | `move` walk 0.64-0.82: the muzzle dives into the torn front edge of the coat at the thigh | carry the left hand 5 cm farther out, muzzle 10 degrees outward |
| MINOR, POSE/RIG | left pistol in the stand | "front left", "low", "half high": barrel lies on the coat in the same grey and vanishes | the same turn, it opens a gap |
| MINOR, POSE/RIG | swing2 0.15, cast 0.17-0.25 | left arm is folded over the chest, the second barrel runs under or against the right forearm | cross one barrel's width higher |
| MINOR, POSE/RIG | stowed pistols | `peace` back: grips stand up as high as the elbows, the right one touches the forearm in the picture | 5 cm lower and closer together |

- **Single highest-impact fix:** muzzle of the lowered pistol outward, clear of the coat.

## Wizard

- **Score:** 8.7 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | staff arm, `armR` | "front", "half high, behind": arm nearly straight to the side, 0.47 outward, close to the limit | staff 10 cm closer |
| MINOR, POSE/RIG | swing2 0.26, swing3 0.36 | the lower half of the staff runs straight at the belly and vanishes at the waistline; beside or inside not verifiable | point the butt past the right hip |
| MINOR, POSE/RIG | hands at peace | `peace` 1 and 4: fingertips meet loosely before the belt without touching, both half open | let one hand hold the other wrist |
| MINOR, MODEL | skirt | below the belt near-black blue on brown, the legs are one dark mass | none in pose |

- **Single highest-impact fix:** staff closer to the body.

## Totem Master

- **Score:** 8.5 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | swing2 0.39, swing3 0.43 and 0.69 | the thin end of the staff runs horizontally to the belt and vanishes there at the moment of the hit; beside or inside not verifiable | aim the butt behind the right hip, not at the navel |
| MINOR, POSE/RIG | run, staff | `move` run front 0.00-0.06, 0.53: the staff crosses belly and knee diagonally, its end lies on the forward shin | carry it 10 cm farther out |
| MINOR, POSE/RIG | totem on the hand | "his left": perched on the fingers' root of a dead flat palm, nothing holds it | curl fingers and thumb 15 degrees round the base |
| MINOR, MODEL | cloak and hair | from behind hair, feathers and skirt are one brown mass, at 100 px a haystack; arms carry the reading | none in pose |

- **Single highest-impact fix:** staff butt past the hip in the blows.

## Arcane Sorcerer

- **Score:** 8.1 / 10
- **Verdict:** REJECT, REWORK REQUIRED

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | left hand, fingers | near "left, behind", "left hand", "his left", "front right": the orb floats above a **clenched fist**. The hand is curled as if round a handle; it neither carries nor conjures | open the hand: fingers extended to 15-25 degrees of curl, slightly spread, palm up under the lower spike |
| MAJOR, POSE/RIG | orb before the face | `move` cast 0.19-0.35 (the red moment) and swing3 0.33: the orb covers mouth and beard, in swing3 the whole face | keep the orb hand at breast height and 15 cm to his left in both clips |
| MINOR, POSE/RIG | orb before the chest | "front left", "half high", "front left, game": orb lies on the purple cape, purple on purple | 8-10 cm farther out |
| MINOR, MODEL | halo | "back, game", "back left, game": from behind the ring cuts through the outline of the head and reads as a yoke | none in pose |

- **Single highest-impact fix:** open the left hand under the orb.

## Rogue

- **Score:** 8.9 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | right dagger | "front", "front, game", near "right hand": blade lies flat before the belt, hand on the hip bone; from the front it is a dark sliver | turn the point 15 degrees outward |
| MINOR, POSE/RIG | stowed daggers | `peace` back: grips stand up against the inside of the elbows; the right one overlaps the upper arm | 4 cm lower, points less crossed |
| MINOR, MODEL | daggers | dark green on grey trousers, only the thin light edge reads at 100 px | brighter edge line |

- **Single highest-impact fix:** open the right dagger away from the belt. Shoulders, armpits, elbows, both grips and the boots are clean; this is the standard for the rest.

## Vampire

- **Score:** 8.7 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | stowed goblet | `peace` 2 and 3: goblet hangs upside down at the hip and still shows its full red surface of blood | hide the liquid mesh while stowed |
| MINOR, POSE/RIG | stowed sword | `peace` 3: the end of the blade runs into the stowed goblet | move the goblet 8 cm outward or tilt the blade |
| MINOR, POSE/RIG | goblet before the body | "front left", "half high", "low", cast 0.21-0.38: goblet covers breast, in the cast the chin; "front left, game" silhouette shows neither sword nor cup | 8-10 cm farther to his left |
| MINOR, POSE/RIG | sword behind | "front left", "front left, game", walk at the game angle: the blade points away from the viewer and disappears, only the basket is left | swing the point 20 degrees outward |
| MINOR, MODEL | collar | "his left", walk and run from the side: the tall collar covers mouth and jaw | none in pose |

- **Single highest-impact fix:** sword point farther outward, so that a blade is seen from every side. The grip itself (fist in the basket, under the guard) is right.

## Lancer

- **Score:** 8.6 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | shield, `foreL` | "front left", "half high", "low": the shield hides him from collarbone to shin; half of the idle strip shows a door with a head | turn the shield 15 degrees outward about the forearm, 5 cm lower |
| MINOR, POSE/RIG | left upper arm | 0.48 outward by the numbers, just under the limit; "back" shows the elbow carried away from the ribs by the shield | elbow 5-8 degrees in |
| MINOR, POSE/RIG | swing3 0.17 | the lance cone lies on the upper rim of the shield; contact not verifiable | lift the lance hand 6 cm in the wind-up |
| MINOR, POSE/RIG | stowed lance | `peace` 2: lance stands clear of the shield by a hand's breadth, held by nothing | bring it 6-8 cm in |
| MINOR, MODEL | inner face of the shield | "back": thin light hairs stand out along the inner edge, stray slivers | none in pose |

- **Single highest-impact fix:** open the shield so that chest and belt show.

## Slime Lord

(Skin judged as shape only; the flat blue belongs to the bench.)

- **Score:** 8.5 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | mace head | "front left", "his right", "low": the head hangs in the torn purple strips of the skirt, one strip tip lies over it, spikes a finger from the shin | swing the head 10 cm outward |
| MINOR, POSE/RIG | walk | `move` walk 0.46-0.64 and walk back 0.37-0.55: the mace swings between the legs and out of sight behind the skirt | shorten the backward swing, keep the head outside the thigh |
| MINOR, POSE/RIG | swing2 0.15-0.27 | wind-up across the body: head comes out behind the left hip pouch, the haft presses on belt and vials; depth not verifiable | hold the hand 8 cm farther from the belly |
| MINOR, MODEL | belt | vials, pouches, straps and papers in one band of the same size; right forearm cuff touches a vial (near "right hand") | none in pose |

- **Single highest-impact fix:** mace head out of the skirt, in stand and walk.

## Death Knight

- **Score:** 8.6 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | blade against right pauldron | "back", "half high, behind", walk back 0.37: the blade stands between and against the shoulder spikes; "from above" its edge lies over the plate. No cut is proved, but there is no air | blade 5 cm outward or 8 degrees steeper |
| MINOR, POSE/RIG | left forearm | "front", "half high": the arm lies as a bar over the chest and hides the blue rune, his only colour | left hand 6 cm lower on the long grip |
| MINOR, POSE/RIG | boots | "front", "back": 37 cm and both toes turned out, the knees stand inside the boots | right toe 8 degrees in, 4 cm narrower |
| MINOR, MODEL | values | armour, cloth and blade share one brown-black; at 100 px only blade and spikes read | none in pose |

- **Single highest-impact fix:** air between blade and right pauldron. Right hand under the guard, left above the pommel: correct.

## Dragon Knight

- **Score:** 8.8 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | run, shield | `move` run front 0.00-0.60: the shield's upper corner lies against the sword fist and wrist | shield arm 6-8 cm outward |
| MINOR, POSE/RIG | sword hand | near "right hand", "from above": guard rests on the belt fringe, grip hidden between hand and hip | 3 cm forward |
| MINOR, POSE/RIG | right hand at peace | `peace` 2-4: the elbow is pushed back between body and stowed sword; blade edge a finger from the forearm | hand lower on the hip, elbow forward |
| MINOR, MODEL | hair | from behind one large brown-red mass against a brown-red shield | none in pose |

- **Single highest-impact fix:** keep the shield corner off the sword hand in the run.

## Dragoon

- **Score:** 8.2 / 10
- **Verdict:** REJECT, REWORK REQUIRED

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG | spear in the walk | `move` walk front 0.33-0.75: the spear head stands in front of the face for half of every round, one eye and the mouth gone; the shaft swings from left shoulder to nose | hold the shaft to the line of the stand (head past the left shoulder), let it sway 5 degrees, not 40 |
| MAJOR, MODEL / skin weights | cloth strips at the left hip | "front left", near "left hand", swing1 0.46, swing2 0.38, swing3 0.28: a bundle of blue strips stands beside the hip with free spiked upper ends and air on all sides; it hangs from nothing once the arm is up | no remodelling needed: weight the strips wholly to hips/spine instead of the arm, 5 cm in; or hide them |
| MINOR, POSE/RIG | spear at the game angle | walk, game 0.33-0.75 and "front left, game": spear seen end-on before the belly, his main sign is lost | follows from the first fix |
| MINOR, POSE/RIG | left wing | near "left, behind": the lowest wing point lies on the left upper arm | wing 8 degrees up and back |

- **Single highest-impact fix:** steady the spear in the walk so it never passes the face. The stand itself is right: two hands, no shield, upright.

## Ninja

- **Score:** 8.7 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | knees | "his left", "his right": both knees clearly bent, the lowest stand I noted among the twenty. Not a crouch, but the owner asked for upright | hips 3 cm higher |
| MINOR, POSE/RIG | cast | `move` cast 0.11-0.57: hands and blade hardly move, no cast can be read | left hand off the grip, a sign before the chest |
| MINOR, POSE/RIG | scabbard at peace | `peace` 3: the end of the scabbard lies against the left hand | scabbard 5 cm back, or hand forward |
| MINOR, MODEL | values | vest, gloves, grip in one black: the two fists on the grip melt together (near "right hand") | none in pose |

- **Single highest-impact fix:** a cast that can be seen. Grip under the guard, second hand below: exemplary. Bones: 51 where the others have 47.

## Carrion Witch

- **Score:** 8.5 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | staff arm | "front", "back", "half high": upper arm 0.46 outward and nearly straight elbow, staff a full arm away; close to the limit | elbow 10 degrees softer, staff 10 cm nearer |
| MINOR, POSE/RIG | lantern | near "boots", "front left", "low", walk side: lantern hangs directly before the left shin and knee; in the walk it meets the thigh line at every step | hand 6-8 cm outward |
| MINOR, POSE/RIG | stowed things | `peace` 2: hair runs down into the top of the lantern; the staff's foot stands a hand's breadth clear of the body | lantern lower and outward, staff foot in |
| MINOR, POSE/RIG | raven | "his left", walk and run from the side: raven covers the whole lower face | bird 5 cm back on the shoulder |
| MINOR, MODEL | face and cloth | near "right shoulder": black speckle breaks up mouth and cheek, brown bodice without edges; 13,962 triangles, the heaviest skin of the twenty | none in pose |

- **Single highest-impact fix:** staff nearer, elbow softer.

## Boomerang Knight

- **Score:** 8.6 / 10
- **Verdict:** APPROVE

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MINOR, POSE/RIG | left boomerang | "front left", "low", walk front 0.18-0.55, walk game 0.64-0.82: the lower wing lies across both shins and hides the feet. From the side it is well in front, so no cut | turn the wrist 25 degrees so the elbow of the wood points outward |
| MINOR, POSE/RIG | right boomerang | "front left", "back right", "hurt": it runs behind or before the head, fist at the jaw | fist 8 cm outward |
| MINOR, POSE/RIG | at peace | `peace` 1: the outer boomerang stands clear of the back by a hand's breadth, no strap | both 4-5 cm in |
| MINOR, MODEL | wood | grey-brown wood over grey-brown skirt and boots; the turquoise carving is the only separation | none in pose |

- **Single highest-impact fix:** left boomerang out of the legs. Boots, armpits, shoulders: clean.

## Bard

- **Score:** 8.3 / 10
- **Verdict:** REJECT, REWORK REQUIRED

| Severity | Region / bone | Failure seen | Fix |
|---|---|---|---|
| MAJOR, POSE/RIG (weights) | cape edge, right side | `move` run back 0.33-0.40: dark scraps float in the air beside the elbow, parted from the cape; light slivers at the same edge in near "left, behind" | weight those islands to the same bones as the cape next to them, or cut them |
| MAJOR, POSE/RIG | lute in run and casts | run 0.00-0.13, run game 0.13-0.33, swing3 0.38, cast 0.28: the right hand is off the lute and its body hangs before the belly, held by the neck alone, no strap | left elbow in, body of the lute pressed to the ribs; right hand stays on it in the run |
| MINOR, POSE/RIG | outline | silhouettes 2, 3, 6, 7, 10, 11: lute inside the body, a cloaked man without a tool; "his left, game" hides the neck too | neck of the lute 15 degrees farther up and outward |
| MINOR, MODEL | hands | brown gloves on a brown lute: neither fingers nor strings read (near "left hand") | none in pose |

- **Single highest-impact fix:** fasten the loose cape scraps. Grip on neck and strings in the stand is right.

## Shared by several heroes

1. POSE/RIG: things in the left hand lie before the trunk and vanish or hide it at the game angle: Necromancer, Arcane Sorcerer, Vampire, Slime Lord, Gunner (left pistol), Lancer (shield), Boomerang Knight, Bard.
2. POSE/RIG: weapon seen end-on from front left: Vampire, Dragoon (walk), Rogue.
3. POSE/RIG: long staffs held with a nearly straight arm (Monk, Wizard, Carrion Witch); their butts run at the belly in blows (Monk, Wizard, Totem Master).
4. POSE/RIG: props across the face: Dragoon (walk), Arcane Sorcerer and Vampire (casts), Boomerang Knight.
5. POSE/RIG: stowed gear touches hands, elbows or other gear (Gunner, Rogue, Ninja, Vampire, Carrion Witch) or stands clear of the back (Lancer, Boomerang Knight, Carrion Witch).
6. Skin weights: loose cloth: Dragoon (hip strips), Bard (cape scraps), Barbarian (flap at the left armpit).
7. MODEL: brown on brown with speckle, no separation at 100 px: Ranger, Necromancer, Totem Master, Wizard, Death Knight, Boomerang Knight, Bard, Carrion Witch.
