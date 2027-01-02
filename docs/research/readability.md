# Who stands out from the floor, and how others do it

2 January 2027. The owner: "There really needs to be something besides the green/purple/red outlines that make the players, NPCs, and Enemies pop out from the background more without looking washed out." And: read ten articles, "SPECIFICALLY ACTION RPGS LIKE THIS GAME". These pages were opened and read. What we built from them: `POP` in `src/render/post.js`, the end of `src/render/surface.js` and its twin `src/render/gpu/surface.js`, `src/render/pools.js`.

| Source | What it says | What we took |
|---|---|---|
| [Diablo III's art director at GDC 2012](https://www.gamedeveloper.com/design/gdc-2012-diablo-iii-s-art-director-shows-off-design-process) | the picture is built in layers; the background is dimmed; characters get light of high contrast | the place steps back (`place`, `grey`), the living have a key light of their own (`key`, `figure`) |
| [4Gamer on the same talk](https://www.4gamer.net/games/008/G000817/20120309086/) | backgrounds keep low contrast, no pure black and no pure white | bright patches of the floor are pressed down more than the rest of it |
| [Blizzard's art philosophy in Diablo III, 80.lv](https://80.lv/articles/blizzard-art-philosophy-in-diablo-iii/) | art serves play; every environment has its own colour | pale and level floors have settings of their own (`POP_PALE`, `POP_LEVEL`) |
| [The art of Diablo III, Gameranx](https://gameranx.com/features/id/5666/article/gdc-2012-the-art-of-diablo-iii/) | legibility first, silhouettes before detail | we judge at the size of a phone |
| [Christian Lichtner, Escapist](https://escapistmagazine.com/?p=53947) | "de-emphasize the background" | we take light from the place before we give any to a figure |
| Diablo IV quarterly updates: [1](https://news.blizzard.com/en-gb/diablo4/23746639/), [2](https://news.blizzard.com/en-us/article/23964183/iv), [3](https://news.blizzard.com/en-us/article/23665024/diablo-iv-quarterly-updatejune-2021), [4](https://news.blizzard.com/en-us/article/23788294/diablo-iv-quarterly-updatemarch-2022) | silhouettes; light of the place alone muddies a figure; washed out is a lack of contrast | our light multiplies what is there, it lays no veil over anybody: black stays black |
| [Last Epoch players on enemy clarity](https://forum.lastepoch.com/t/enemy-clarity-visibility-on-ground-in-campaign/43461) | give enemies a simulated light of their own | the key light belongs only to what lives; it goes out with the dead |
| [Grim Dawn, its lead designer](https://steamcommunity.com/app/219990/discussions/0/152392549353614886/) | light from behind the camera helps; raising everything washes it out | the key comes from the eye's side, and only on figures |
| [Valve, Dota 2 character art guide](https://support.steampowered.com/kb/8700-SJKN-4322/dota-2-character-texture-guide) | dark feet, light head | most of the key falls on head and shoulders, none on the boots |
| [Valve, Team Fortress 2 shading](https://www.cs.princeton.edu/courses/archive/fall07/cos597B/papers/mitchell-team-fortress.pdf) | rim highlights that come from above | the moon along the shoulders, in the colour of the man's own cloth (`edge`) |
| [League of Legends, PCGamesN](https://www.pcgamesn.com/how-riots-summoners-rift-update-is-improving-clarity-in-league-of-legends) | interface before effects, effects before characters, characters before environment | sparks and dust at half strength within a metre of the hero; no number before his body |

Could not be opened from here: pages on ArtStation, the Obsidian forum, Luft's paper on depth darkening, Riot's technology blog. Nothing above rests on them.

**Measured** with `node tools/tests/pop.js` (the same frozen fight without and with it): dark and middling lands gain 11 to 40 % in how far bodies stand out. Salt flats gain nothing and are asked only to lose nothing. In the Frozen Reach and for the Paladin in the Moth Cathedral some runs stay under the tenth the test asks for; the three critics approved both by eye ([round 79](../critics/round79)).
