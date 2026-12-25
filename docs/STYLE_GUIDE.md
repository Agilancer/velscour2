# The style guide

The look has a name: **Grim Nocturne**. A church at three in the morning, after something happened in it. Realistic, painted, wet. Never cartoon, never clean, never neon.

## The five sentences

1. **Dark is the canvas, light is the subject.** Most of the picture is deep blue-black; what matters is lit by something you can point at.
2. **Everything was beautiful once.** Gilding under the grime, lace under the blood, a saint's face under the moss.
3. **Horror is anatomy gone wrong for a reason.** A choir whose ribs became organ pipes. Never random spikes, never "a big spider".
4. **Weight.** Steel drags, cloth lags, bodies fall like bodies, blows stop on bone.
5. **Every screenshot could be the cover.**

## Colour

| Role | Colours | Share of the picture |
|---|---|---|
| Night | blue-black, slate, cold moon | 60% |
| Stone and cloth | grey-brown, bone, tarnish, oxblood, rotted green | 25% |
| Fire | candle gold, forge orange | 10% |
| Blood | `#6b0a08` when thin, almost black when deep, wet highlights | always somewhere |
| Magic | one hue per class, never two | only while it happens |

- Model paint: lightness .18–.45, saturation under .45, except blood, gilding and gems. `tools/borrow/measure.py` prints a model's numbers beside ours.
- **Pure white and pure black are not paint.** Bone is yellow-grey. Black cloth is dark blue or dark brown.
- Loot colours are the genre's: white, blue, yellow, orange, green for sets. Nothing else in the world uses those four as flat light on the floor.

## Light

- Every area has **one light idea**, written in `world.js` (`light:`). The temple: moonlight falls in through the broken roof; candles hold the rooms; red glass where it is wrong.
- Moon from behind-left, cold, casts the long shadows. Lamps are warm, small, many, and flicker each in their own time. Something red marks danger.
- Fog glows round every lamp. The mist lies low and is coloured by the blood of the place.
- Emissive things **light their surroundings**. A glow without a lamp beside it is a sticker.
- Flash with restraint: a spell lights the walls for a tenth of a second; it never whites out the picture. At most one full-screen shake a second, and settings can turn it off.

## Surfaces

- Painted by hand in feel, physical in behaviour: colour, normal, roughness, metal, occlusion. Roughness carries the story (polished by hands, dulled by soot, slick with grease).
- **Old damage has direction.** Rust under rivets, wax down from the flame, blood away from the wound, dust on top faces.
- Floors: big shapes first, then cracks, then dirt; two scales of the same paint laid over each other so it never tiles visibly.
- What is spilt stays. The blood map (`gore.js`) wets stone, props, cloth and people alike.
- Texels: 1K for people and foes, 2K for guardians, 512 for hand props. Nothing blurrier than its neighbour.

## Shape

- **Read from above.** The camera looks down 52 degrees through a long lens (27°) from 22 metres or more, so everything is drawn almost without perspective, as in the old games. Shoulders, heads, weapons and cloaks are the character; shins are not. Exaggerate the top third by a tenth.
- One big idea, two supporting ones, then rest for the eye. If everything is detailed, nothing is.
- Heroes stand 1.75–2.0 m, broad and grounded. Common foes about the same, thinner. Heavies 2.4–3 m. Guardians 4.5 m and over.
- **Faces.** Eyes level, both the same size, looking the same way; a jaw, a real nose, lips that close; no melted ears; skin with pores and dirt, not plastic. Every hero's face is checked at arm's length, from the front and both three-quarters. The Paladin's twice.
- Weapons are 15% bigger than life and have a story: the nail that crucified him, the bell that would not stop.

## Movement

- Feet stay where they are put. Stride comes from true speed (`rig.js`), so nobody slides.
- Every blow: wind up, whip through, **stop on contact**, recover. The stop (`hitstop`) is what makes it hurt.
- Classes are told apart by gait with the lights off: the Barbarian leads with the chest, the Rogue with the knees, the Necromancer does not hurry.
- Cloth, hair, chains, bells and hanging meat always follow late.
- Foes move wrong: a joint too many, a head that arrives after the body, a pause where a person would not pause. Each in its own way.

## Gore

- Every death is one of: cut in two, taken apart, burst, frozen and shattered, burnt to a frame, dissolved, crushed flat, or simply dropped, and it **follows from what killed them**.
- Limbs keep their skin and show meat and bone at the cut. Pieces bounce, roll, bleed and lie there. Blood is dark, wet and glossy, sprays along the blow, runs on walls, drips off things, prints under boots.
- Heroes get bloody and stay bloody until they rest.
- Not gore for a wink: no gags, no smiley intestines, and never anyone under age, nor sexual violence.

## Magic

- A spell is **stuff**, not light: wax, iron, glass, ash, teeth, sap, wire. Then the stuff glows. Each class has its own materials ([`SKILLS.md`](SKILLS.md)).
- One idea per spell that a player could draw on a napkin.
- It leaves something behind: a scorch, a rime, feathers, holes in the floor.

## Sound

Close, dry, heavy. Bells that are not quite in tune. Choirs that are not well. Meat, not cartoon squelch. Every skill has its own phrase; every foe announces itself by ear before it is seen.
Silence is part of the mix: between packs you hear wax drip.

## Words

- Names are plain English with a wound in them: *The God Under the Lintel*, *Weeping Sky*, *Blood Tithe*. No apostrophes in the middle of words, no "of Doom".
- Flavour text: one or two dry sentences, from someone who lives here. Funny only by being true.
- Buttons say what they do.

## The interface

- Blackletter for titles (`Grenze Gotisch`), Cinzel for labels and numbers, Alegreya Sans to read. Iron, bone and old brass on near-black; blood red means yes.
- The picture is the game: panels stay at the edges, the middle third is always free.
- **Portrait**: orbs and skills in the bottom quarter, under the thumbs; map and buttons top right. **Landscape**: a bar at the bottom centre. Touch targets 44 px, text 13 px or more, safe areas respected.
- Icons are photographs of the real item. Skills are the first game's painted icons.

## The two tests

- **The squint test**: half-close your eyes at a screenshot. Hero, danger and way out must still be there.
- **The neighbour test**: put the new thing between two things that are already in the game. If the eye stops on it for the wrong reason, it goes back.
