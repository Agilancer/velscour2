# Sound and music

**The rule in a line:** close, dry, heavy, a little out of tune; everything has a voice that is only its own, and silence is part of the mix.

A Claude session cannot hear. So: build by the rules below, compare with what exists (`unique.mjs` compares the recipes of all skills), check that nothing throws, and **say in the report that nobody has listened**. The owner's ears decide.

## The words

**Dialogue.** Each line has one speaker. The first audio gesture primes `assets/audio/dialogue/voices.mp3`, a mono bank of short nonverbal performances. `src/audio/dialogue.js` assigns a register, speed and filter to each class and named keeper. Each new caption schedules up to three takes through the effects slider. Narration and mail are silent. The shop greeting plays once on entry. Skip, travel and quiet scenes cancel pending takes. Keep crowd loops out of these scenes.

**A recording comes first** (`assets/audio/pack`, 3,743 clips, listed in `src/data/sounds.js`). `src/audio/library.js` knows which clip belongs to which name, fetches it when a place or a hero needs it, and forgets what has not been heard for longest. Code still says `play('slam')`, `phrase(...)`, `voice(...)`; nobody names a file. Hero abilities use recordings throughout. Keep the current bar, basic attack, signature and ultimate ready. When a recording is loading, choose a recorded material, element or combat cue. Other systems such as creature voices can still use the browser instruments.

`src/audio/audio.js` holds the older recordings (`FILES`), the instruments made in the browser (`MADE`), the voices of the foes (`VOICES`); `src/audio/score.js` plays the music from a few numbers per place.
A sound is a list of layers `[name, volume, pitch, delay]`, plus `['~tone', volume, from Hz, to Hz, seconds, wave, delay]` and `['~hiss', volume, from, to, seconds, sharpness, delay]`.

## Numbers

| | Value |
|---|---|
| Layers | two to four: **what it is made of** + what it does + where it lands |
| Volume | hit of a quick skill under .6; ordinary .5 to .8; great blow .9 to 1.2, one a second at most |
| Length | blow .1 to .3 s, spell .4 to 1.2 s, ultimate to 2.5 s |
| Weight | something under 120 Hz in every heavy blow (`slam` pitched to .55) |
| The same sound again | not within .05 to .12 s (`GAP`), pitch wanders by 5 to 15% |
| Distance | a foe over 26 m away is silent; what is off to the side sounds from there |
| Music under a fight | drums rise with `heat`; the lead speaks less |

## Who sounds like what

- **Classes** sound of their materials (table in [`../SKILLS.md`](../SKILLS.md)): Paladin bells, iron, choir breath · Ranger wood, gut string, wing · Wizard paper, furnace, brass · Necromancer drawers, bone, damp · Barbarian hide drum, stone, breath · Dragoon wind, falling metal · Totem Master wood knock, thunder · Death Knight ice, chain · Arcane Sorcerer glass, clockwork · Carrion Witch crows, flies, thread · Bard the strings themselves, a slow clap · Slime Lord bubble, jar · Boomerang Knight whirr and catch · Lancer gate, portcullis · Dragon Knight forge, wing · Gunner powder, brass on stone · Monk gong, bead, palm · Rogue silk, razor · Ninja paper, one breath · Vampire a cup, a heart, a harpsichord with missing strings.
- **A foe announces itself by ear before it is seen.** Four sounds at least: sees you, attacks, hurt, dies. The Hymn Husks are a chord; a new kind has its own interval, or none.
- **Velscour** (`src/audio/velscour.js`): the level-up commentary keeps its own sound. A slack string and one an octave under it go through a mouth as big as a doorway, and the mouth makes the vowels of the very line that is being written, a syllable at a time; pitch, swing and roughness come from his mood. Before it the crown falls and the nails pull three times, after it the lids tear shut.
- **The heroes** (`src/audio/heroes.js`, recordings in `assets/audio/heroes/<class>`): Sixty lines and twelve cries each, by one speaker each. Totem Master and Dragon Knight have a script and no recordings yet: they are silent, and at death they keep the old cry (`herodie`).
- **A voice out of words** (`src/lands/quick.js`): `voices({ xx_brute: 'giant deep wet chain' })`: 22 kinds of throat, 17 things that may be heard in it, and the name bends all of it, so that two of the same words are not the same. Good enough for a quick place; a guardian deserves one by hand.
- **Interface**: iron, wood, parchment; short and quiet; a coin is a coin. No synthetic beeps.

## Field recordings

- `src/audio/field.js` resolves a town's keeper or a wayside's speaker before comparing words. Costumes can be shared. Match the complete text after case, punctuation and spacing are removed. A missing reading leaves the existing murmur. A passing remark stays near the hero and yields to a conversation. `hushLine` cancels even a pending download. Settings → Sound offers Murmurs and a separate listening panel. Auditioning one line leaves the player's choice intact.
- Start a foe's cue with its kind and index in `F.do`. Keep that cue on a projectile. The warning, launch and contact each play once. Delayed attacks use their own release. A sustained spell fades on stun, freezing, death, expiry or a scene change. Lair and Grateful scripts use their own names. The first floor warning supplies the release time when it arrives before the default beat. Guests receive event keys and positions and use their own mixer.
- Footfalls follow distance, with separate takes for wings, sliding and heavy feet. Keep movement sounds off sleeping or rooted creatures. The 95 current places have stereo beds. The 678 spots include 298 reserved for future areas. Start the new loop before fading the fallback, lower it for speech and stop local sounds on travel.
- `python3 tools/field_audio.py /path/to/extracted/packs --verify` compares every source MP3 with the shipped bytes and indexes. Omit the flag to rebuild in a clean output directory. Bump the index version in `field.js` when updating. `world.json` maps game events and bank names, `lines.json` maps words and `cast.json` supplies the listening panel. A reference holds the bank index, byte offset and length. A Range request asks for one complete MP3. A host that sends whole files uses a cache of two banks on a phone or five on desktop. The decoded library has its own time budget.
- Run `node tools/tests/field-audio.js` for identity, timing, cancellation, guest events and both HTTP responses. Run `node tools/tests/field-decode.js` for every MP3, then `node tools/tests/sounds.js` for the live mix. Use `?sounds=old` to check the fallback.

## When a hero speaks

One voice at a time, at its own pitch, and never louder than the fight. The numbers are in `SAID` (weight, rest, patience); the thresholds came with the pack and are there to be tuned by ear.

| | Rule |
|---|---|
| Who goes first | death, then life warnings, a guardian's rise and the great stroke, then signature and scream, then ordinary talk, then grunts, then jokes. Down to signature and scream they cut a lesser voice short; below that one waits |
| Calls of skills | one in 8 to 12 seconds, never the same twice running, by hand and on auto alike; the plain blow hardly ever calls, it grunts now and then |
| Life | under 30% and under 12%, once each, again only after recovery (over 50%, over 30%) |
| Mana, cooldown, empty flask | only when a **hand** asked for it. Auto-play never complains of a button. Whoever pays in blood does not speak of mana; what a bargain or a law forbids is not commented on |
| Velscour | he speaks first. What the hero says about a new level comes when he is gone |
| A guardian lifts his arm, a great find rings | no ordinary talk begins |
| Jokes | after seven quiet seconds, 90 to 170 seconds apart, never in Herrington Hollow |
| An open panel | nothing begins, nothing goes stale |
| Too late | what could not be said in time is dropped, never said late |

A new pack, or the two who are missing: `python tools/voices.py <zip>`, then the two tests below. The WAV masters stay outside the repository.

## The recordings

| | Rule |
|---|---|
| Loudness | every clip has a gain in `sounds.js`, measured against the sound it replaces (`node tools/tests/loud.js write`), never set by hand. A clip that would clip stays softer: 158 of them, by up to 7 dB |
| Air of a place | halfway between the old, nearly silent bed and what the pack suggested |
| A skill in one movement | its clip plays whole at the cast and swallows its own landing lines |
| A skill that flies, falls, waits or leaps | play the opening of the recording at release, then start the impact at the target when it lands. The Wizard’s Meteor splits at .82 s |
| Repeated hits and custom cues | use a short recorded accent, limited to one per .09 s per use. Keep synthetic layers out of normal hero playback |
| Lands and foes newer than the pack | 11 places borrow a related air (`LENT`), a lair has its own `beds` or else the air of its land, 57 voices of foes keep the ones made in the browser |
| A room that is told to be quiet (`audio.quiet`) | is quiet for recordings too; whoever lets `step` through lets the boots on every ground through |
| Comparing | `?sounds=old` plays the game as it was before the pack |
| A new pack | `python tools/sounds.py <zip>`; it keeps the gains already measured. The WAV masters stay outside the repository |

## The soundtrack

34 songs of the owner (`assets/audio/ost`), three minutes each. **Which song where: `src/data/songs.js`; how it is played: `src/audio/tune.js`.** The game still only says `audio.music('land')`.

| | Rule |
|---|---|
| Whose song | a place's own, else that of a lair or hunt, a town, the land. A new place needs nothing: it has its land's |
| Who fights | guardian 31, lord of a land, lair or one of the Grateful 32, Velscour 33, the breach 34 |
| From place to place | 2.2 s of equal power; two places with one song: it goes on |
| Into a fight, out of it | 0.9 s in; then 2.4 s of quiet, and the place comes back in 4.5 s where it was broken off |
| Loudness | from the measured LUFS: places -15.5, title and guardians -13, before the slider |
| Somebody speaks | the music steps back to .6 for as long |
| At its end | 1.2 s of breath, then from the beginning |
| Cannot be had, or `?sounds=old` | the made-up song below plays |

## A place's made-up song (what plays without the soundtrack)

One line in `src/data/places.js`: `song: { root, mode, beat, lead, often, drone, drum, bass }`. **No two places share lead, mode, beat and drone.**

| Place | Root Hz | Lead | Drone | Beat s |
|---|---|---|---|---|
| gallows_road | 73.4 | fiddle | reed | .46 |
| weeping_orchard | 82.4 | box | strings | .52 |
| thornwood_barrow | 65.4 | lyre | reed | .58 |
| forsaken_wilds | 92.5 | flute | wind | .44 |
| charnel_vaults | 61.7 | bones | choir | .40 |
| skull_catacombs | 55.0 | horn | choir | .38 |
| moonlit_necropolis | 69.3 | glass | strings | .60 |
| desecrated_cathedral | 65.4 | organ | choir | .55 |
| fungal_grotto | 77.8 | drops | glow | .50 |
| iron_express | 58.3 | steam | engine | .30 |
| infernal_forge | 49.0 | anvil | engine | .33 |
| frozen_ossuary | 87.3 | glass | wind | .66 |
| herrington_hollow | 73.4 | voice | strings | .74 |
| ruined_temple | | a recording, *stone_room_reverberation* | | |

Leads there are: fiddle, box, lyre, bones, horn, glass, organ, drops, steam, anvil, voice. Drones: reed, strings, choir, glow, engine, wind. More of both in `src/audio/leads.js`, so that nobody has to touch the score: cello, harmonium, dulcimer, pipes, slats (boards of coffins), jaw, conch, icicles, kettle, chant, whistle, lute, nails, gong, clock; bowls, bees, surf, mine, bellows, wires. A new land deserves a new lead: ten lines there.
A land that is fetched later (`src/lands/<land>/index.js`) brings its own: `song: { ... }`, and `sounds` for its own noises. `node tools/tests/acts.mjs` reads both places and says who sounds like whom.
Modes are dark (a lowered second or sixth, or whole tones for what is not of this world). `often` .16 to .40: the lead mostly says nothing. A bed of air (`beds`) at .18 to .55 lies under it.

## Rules

1. Between packs one hears wax drip. Do not fill it.
2. Meat, not cartoon squelch. Bells not quite in tune. Choirs that are not well.
3. The three things one must hear in any noise: a guardian's great blow being told, the hero nearly dead, a great find.
4. Every volume goes through master, music, effects; a tab in the background is silent.
5. Recordings only from what is in `assets/audio` or free to use, with the source noted in `docs/HANDOFF.md`.

## Checks

`node tools/tests/ability-audio.js` checks every skill, signature and ultimate using the actual decoded recordings, including delayed hits, equipment changes and a cold cast.

`node tools/tests/songs.js` (every place has a song, the crossings have no hole)

`node tools/tests/sounds.js` (no clip missing or left over, the right one at the right moment, no clipping; `part=paper|rules|play|old`) · `node tools/tests/loud.js part=1/3` (as loud as what it replaced)

`node tools/tests/voices.mjs` (every skill has its call under its true name) · `node tools/tests/heard.js` (said when it should be, silent when it should be)

`node tools/tests/unique.mjs --all` (0 alike) · `node tools/tests/looks.js <class>` (a name that does not exist is a fault) · `play.js` (0 errors).
