# Gore, deaths, and every effect that is not a skill

**The rule in a line:** what killed it decides how it dies, the pieces are its own, everything has weight, and what is spilt stays.

The owner's word: grimdark, "gore/blood filled and gibs flying everywhere". It is never toned down.

## Which death

`kill()` in `src/game/game.js` chooses. Keep it so: death follows cause.

| Killed by | Dies as | Looks like |
|---|---|---|
| a great or critical blow, or far too much damage | `gib` | bursts: its own limbs, five to nine pieces of meat a head, a splash along the blow |
| cold (a frozen one always) | `shatter` | stiffens, breaks into ice and meat, clinks, melts |
| fire, one in two | `burn` | falls burning, edge of embers eats it from outside to a black frame |
| holy, four in ten | `light` | light through the cracks, ash upwards, a shadow burnt into the floor |
| shadow, arcane, a third | `void` | drawn together into a point, a mist that falls down |
| poison, acid, not quite half | `melt` | sinks, bubbles, a puddle with bones in it |
| a blade | `maim` | the head, an arm, now and then a leg comes off; a jet that weakens with three heartbeats; then the body falls |
| anything else | `fall` | drops the way it was struck: forwards, backwards, sideways |
| guardian | `boss` | its own last scene, 2 to 4 s |

**Every kill leaves something on the floor.** A new foe names its own fluid and pieces (wax, sap, ink, slag, straw, coal): never red blood out of a wooden thing.

## Numbers

| | Value |
|---|---|
| Blood | `#6b0a08` where it is thin, nearly black where deep; roughness .15 wet, .6 after a minute; dries browner, never vanishes while one is in the area |
| Along the blow | a splash 1.5 to 4 m long, in the direction of the strike, drops growing smaller outwards |
| Pool | .6 to 1.6 m, grows for 2 s after the fall |
| Pieces at once | low 40, mid 90, high 180 (about); the oldest sink first |
| A piece | starts at 3 to 8 m/s with a spin, gravity 9.8, bounces once or twice, leaves a print each time, lies still by 2 s |
| Bodies that stay | 7, on `high` 14; then they go down into the floor slowly |
| Freeze and shake | hitstop see [`animation.md`](animation.md); shake .12 for a burst, .5 a great blow, 1.0 only guardian and ultimate |
| Effects on screen in a full fight | the hero is always seen: nothing opaque larger than 1 m before him for more than .3 s |

Blood goes through one map (`stage.gore.splat`): it wets stone, props, cloth and people alike, runs down walls, drips off edges, prints under boots. Heroes get bloody with every blow, but never so that their armour is lost under it (`STAIN` in `src/game/body.js`: .42 at most), and it dries to a light spatter within half a minute; in the bag, in the hall and in a town they are clean (the owner, 1 January 2027: a hero who never washed was mud after one land).

## Limits (these are firm)

No gags with bodies, no smiling guts, nothing sexual, no torture shown for its own sake, no child ever hurt or dead on screen, no animal torn for fun (the vermin pop like fruit, that is their joke). Horror has a reason, or it is only dirt.

## Effects that are not skills

- **A hit** says three things in one picture: where, how hard, with what. A spark for metal, dust for stone, a gush for flesh. Small ones under .15 s.
- **A pickup, a level, a find**: something rises or falls, a ring of the thing's own colour on the floor, its sound; under 1 s; then quiet. A level is a column of the class's own stuff, not of light.
- **Weather and air**: motes in every place (dust, spores, ash, snow, sparks), 60 to 200, slow, lit by lamps; never between eye and fight in numbers that count.
- **Danger on the floor**: a dark field with a bright edge in the colour of its element, that fills or closes exactly when it strikes. The one effect that lies above all others.
- **Smoke is dark, dust is brown, mist is blue.** White smoke looks like a fault.
- Colours are linear and may exceed 1: over 1 they bloom. Bright parts 1.4 to 3, for a few pictures.

## How it is made and seen

The painted cells live in `tools/forge/paint.webp`. Run `python tools/forge/fxatlas.py` with Node and ImageMagick 7 available. Its final packing step replaces sixteen masks, then adds the status paintings at 40–55, the soul at 56, the wing at 57 and a brush stroke at 58. Keep the black gutter around each painting for filtering. The brightest colour channel controls coverage.

Use one sign at shoulder height. Stun and terror take precedence over curses. Motion at the feet means a change in movement. Keep the centre free for the weapon and the hit. Timing circles, warnings and the written names on the tablecloth remain live so they match the fight and the campaign.

`src/game/gibs.js` (pieces, meat, jets), `src/render/gore.js` (the map), `src/render/fx.js` (sprites, signs, marks: atlas in `tools/forge/fxatlas.py`), `src/game/vfx.js` (ready-made ones).
`node tools/review/fx.js /tmp/fx` · `node tools/tests/play.js class=barbarian secs=40 shots=10,20,30 size=390x844`, then look at the floor.

## Checklist

- [ ] The death fits the killer; the pieces fit the dead
- [ ] A picture ten seconds after the fight tells what happened there
- [ ] The hero, the danger and the way out can still be read
- [ ] Everything ends or is counted (`looks.js` finds what is left over)
- [ ] On `low` it is still bloody
