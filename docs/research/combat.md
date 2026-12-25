# Combat, enemies, bosses and difficulty in Diablo III / IV / Immortal and Path of Exile 1 / 2

For a single-player isometric 3D action RPG that auto-plays and lets the player step in. Compiled 25 December 2026.

## How far to trust this

**No web page was opened.** This session's network policy blocks page fetches (maxroll.gg, poewiki.net and gamedeveloper.com all failed). Everything web-sourced comes from **search-result summaries**, written by the search tool from the pages. No video was watched and no talk transcript was read in full. To verify against full pages, allow those hosts in the session's network settings.

Tags used:
- **[S]** = seen in a search summary; link follows. Good for direction, check exact numbers before shipping them.
- **[M]** = from memory, not checked in this research.
- **[P]** = my proposal or judgement, not a fact about any game.

---

## 1. Combat feel

### Hit stop, impact, feedback
- A 2022 study that ranked Steam action games by player comments found three features that most affect impact feel: **hit stop, sound coherence and camera control**; lacking deliberate design on any one of them can ruin it [S] ([arXiv 2208.06155](https://arxiv.org/abs/2208.06155)).
- A survey of 200+ game-feel sources calls hit stop perhaps the best-researched impact effect, used to signal the severity of a hit [S] ([arXiv 2011.09201](https://arxiv.org/pdf/2011.09201)).
- More juice is not always better. In an action-RPG experiment (N=3018), **both "none" and "extreme"** feedback gave less play time, motivation and performance than "medium" and "high" [S] ([Kao 2020](https://www.sciencedirect.com/science/article/pii/S1875952118300879)). A CHI 2024 follow-up found amplified feedback *lowered* effectance (-.19) and competence (-.43) [S] ([CHI 2024](https://dl.acm.org/doi/fullHtml/10.1145/3613904.3642656)).
- Hit-stop lengths are from tutorial blogs, not studios, and disagree: light 2–4 frames, normal 4–8, heavy/finisher 8–15 at 60 fps [S] ([Vectraplay](https://vectraplay.com/blog/hit-stop-impact-frames), [GameDesignerX](https://gamedesignerx.com/blog/hit-feedback-in-frames-designing-impact-with-hit-stop-shake-and-knockback)).

**Starting table for an auto-play crowd game [P]** (hit stop must be per-actor, not global, or a 40-enemy pack becomes a slideshow):

| Event | Freeze (ms) | Shake | Extra |
|---|---|---|---|
| Ordinary hit on trash | 0–16, target only | none | flash, flinch |
| Crit | 40, attacker and target | small | bigger number, sharper sound |
| Heavy/finisher skill | 80–110 | medium | ground decal |
| Elite death | 120 plus 0.25 s slow-mo | medium | gib burst, loot sting |
| Boss phase break | 200–300 | large | camera push-in |

Add a global budget, for example no more than 150 ms of freeze in any 1 s [P].

### Animation, input, cancelling
- Wyatt Cheng's GDC 2013 talk on D3 covered health recovery and command input: "lost" clicks, animation structure, interrupting powers and a command queue [S] ([Game Developer](https://www.gamedeveloper.com/design/video-iterating-on-i-diablo-iii-i-s-game-systems), [PureDiablo transcript page](https://www.purediablo.com/wyatt-chengs-gdc-panel-full-video-transcript); I saw only the outline).
- The same developer argued that shallow health pools with very high damage are toxic to strategy [S] ([PureDiablo](https://www.purediablo.com/wyatt-cheng-on-diablo-3-combat-and-healing-changes)).
- Jonathan Rogers on PoE2: the old game had to be ultra fast because attack lock-in felt like losing control; the sequel is meant to be reactive, with several skills that each have a purpose [S] ([Maxroll interview](https://maxroll.gg/poe/news/pax-west-path-of-exile-2-interview-with-jonathan-rogers), [mmorpg.com](https://www.mmorpg.com/interviews/interview-path-of-exile-2s-game-director-jonathan-rogers-chats-gameplay-intentions-inclusions-and-improvements-2000130901)).
- For your game [P]: any manual input cancels the auto-play action within one frame of the input, a dodge cancels everything including wind-ups, and hits commit at a fixed "impact frame" so cancelling never double-fires.

### Death physics
- D3's GDC 2012 ragdoll talk: ragdolls spawn at the current bone positions, inherit velocity from the death animation (so animators steer the fall), and gibbing swaps in a cut mesh and disables selected joints [S] ([slides](https://www.slideshare.net/agebreak/gdc2012-3-ragdolls), [GDC Vault](https://www.gdcvault.com/play/mediaProxy.php?sid=1015499)).
- D3's necromancer team capped on-screen usable corpses and made them identical and quiet, because glowing prototypes drew complaints [S] ([GamesBeat](https://gamesbeat.com/creating-corpses-making-bodies-matter-in-diablo-3/)).

### Readability
- D3's art director named legibility the key principle, with distinct silhouettes so threats can be read [S] ([Gameranx](https://gameranx.com/features/id/5666/article/gdc-2012-the-art-of-diablo-iii/)).

### Density, pacing, time-to-kill
I found **no published studio TTK targets**. Related facts: D4 Season 11 champions come in packs of 3–5, with fewer but considerably harder elite packs [S] ([PCGamesN](https://www.pcgamesn.com/diablo-4/season-11-enemy-rework-loot-changes), [PureDiablo](https://www.purediablo.com/diablo-4-season-11-developer-chat-recap)); DI champion packs are three sharing an affix [S] ([SegmentNext](https://segmentnext.com/diablo-immortal-elite-monsters/)). D4 players complain most about low Helltide density, running screens between packs [S] ([forum](https://us.forums.blizzard.com/en/d4/t/i-hate-helltides-they-are-horrible/133577)).

**Proposed targets, at on-level gear [P]:**

| Target | Time to kill | Notes |
|---|---|---|
| Trash | 0.3–1.0 s | dies in 1–3 hits; die in groups |
| Bruiser | 2–4 s | |
| Magic pack (3–5) | 4–8 s | |
| Rare + minions | 10–20 s | at least 2 affix cycles seen |
| Area boss | 60–120 s | 3 phases |
| Pinnacle boss | 2.5–5 min | the watchable set piece |

Pacing [P]: packs of 12–25 bodies; 2–4 s walk between fights (never over 6); every 60–90 s a beat (elite, event, chest); after each peak a 5 s loot breath. Spectators need rhythm more than constant maximum density.

---

## 2. Monster roles, packs and affixes

### Roles
Blizzard's 2008 D3 design categorised monsters by behaviour, not species, e.g. slow, readable "big hit" attackers and fast "frenzied" ones [S] ([Japanese wiki reproducing it](https://www38.atwiki.jp/diablo_3/pages/33.html)). The skeletal shieldbearer is a slow "health wall" protecting ranged allies [S] ([DiabloFans](https://static.diablofans.com/comments/106131)). D4 gave monsters clearer roles again in Season 11 [S] ([recap](https://www.purediablo.com/diablo-4-season-11-developer-chat-recap)).

**Role kit [P]:** swarmer, bruiser (telegraphed slam), shield wall, archer, artillery (ground circles), charger, leaper, healer, summoner, buffer/banner, exploder, burrower. A pack = 1 anchor + 1 threat at range + fodder + at most 1 priority target (healer or summoner). Auto-play should visibly prioritise the priority target.

### Affixes by game

| Game | Works | Hated, and why |
|---|---|---|
| D3 | Spatial, visible patterns: Arcane Enchanted beams, Frozen (6 orbs, explode after 4 s [S]), Molten trail, Mortar [praise is P] | Reflects Damage and Jailer, both pulled from set dungeons in 2.4.0 [S] ([PTR notes](https://news.blizzard.com/en-gb/article/19941042/patch-2-4-0-ptr-patch-notes)). Waller/Jailer with crowd control are called especially dangerous [S] ([Diablo wiki](https://www.diablowiki.net/Affix)). Vortex, Waller, Shielding, Illusionist, Juggernaut draw complaints [M] |
| D4 | Season 11: 20+ new affixes with less overlap and clearer visuals; minions inherit some; caps on how often and how long CC affixes fire [S] ([recap](https://www.purediablo.com/diablo-4-season-11-developer-chat-recap)) | Resource Burn, Backstabbers, Cold Enchanted removed in 1.1.1 [S] ([Sportskeeda](https://www.sportskeeda.com/mmo/diablo-4-patch-1-1-1-set-remove-three-nightmare-dungeon-affixes)): they removed the ability to play. Suppressor still criticised [S] ([forum](https://us.forums.blizzard.com/en/d4/t/please-do-something-with-suppressor-affix/113152)) |
| DI | Champion packs share one affix, easy to read [S] | Legendary elites stack 3 affixes plus a minion affix; Waller punishes low-mobility builds [S] ([Maxroll test page](https://immortal.test.maxroll.gg/resources/challenge-rifts)) |
| PoE1 | Post-3.20: one mod = one effect; more mods, better hidden reward chance [S] | **Archnemesis**: bundled multiple hidden effects, mods influencing each other, too complex; rewards so extreme (a cited 41,000% rarity on 4 mods) that players brought loot-specialist "culling" characters. Removed in 3.20 [S] ([PCGamesN](https://www.pcgamesn.com/path-of-exile/3-20-archnemesis), [GGG manifesto](https://steamcommunity.com/games/238960/announcements/detail/3444719198700219528)) |
| PoE2 | Distinct telegraphed monster attacks [S, anecdotal] | Proximity tangibility + Mana Siphoner (can't be hit from range, no resource); Shade/Shroud Walker teleporting onto kiters and leaving desecrated ground; an Abyss mod blocking healing and draining life, brutal for melee; generic debuffs make all rares feel alike [S] ([forum](https://www.pathofexile.com/forum/view-thread/3847845), [bug thread](https://www.pathofexile.com/forum/view-thread/3840488)) |

D3's combination rules are worth copying: **at most one hard-CC affix and at most one defensive affix** per elite; Wormhole never with Knockback, Nightmarish, Vortex or Jailer [S] ([D3 wiki](https://diablo.fandom.com/wiki/Monster_Traits_(Diablo_III))).

### Interesting versus unfair [P]
- **Interesting:** changes *where* you stand or *what* you hit first; shows itself before it hurts; has a gap; combines into a shape (wall + beam = a corridor puzzle).
- **Unfair:** turns off a build's core (resource, range, healing, damage type); invisible; unavoidable; stacks CC; only adds health.
- Implementation: give every affix tags (space, control, defence, denial, tempo). Allow one per tag, with a banned-pair list. Never fully disable a stat; reduce it by at most 50% inside a visible zone.
- For auto-play [P]: the AI must have a written answer to every affix (dodge, retarget, break). If it has none, the affix ships only in opt-in content.

---

## 3. Bosses

### What the games show
- PoE2 puts heavy effort into boss logic: one developer said the first boss's AI file is about five times longer than PoE1's first boss [S] ([mmorpg.com](https://www.mmorpg.com/interviews/interview-path-of-exile-2-dev-explains-how-the-sequel-going-stand-alone-led-to-a-better-game-2000132803)). Rogers frames frequent boss death as learning, not punishment [S] ([Maxroll](https://maxroll.gg/poe/news/pax-west-path-of-exile-2-interview-with-jonathan-rogers)).
- **Count Geonor** (Act 1): sword combos, an icy thrust crossing the arena, a charge followed by a cleave if it misses, and a mist phase; praised as one of the best-feeling fights (anecdotal) [S] ([guide](https://lootlore.online/en/path-of-exile-2/guides/poe2-boss-strategies-guide), [Steam](https://steamcommunity.com/app/2694490/discussions/0/598514011709954964/?l=spanish)).
- **Jamanra** (Act 2): storm that slows, pillars, tornado paths, attendants joining [S] (same guide).
- **Arbiter of Ash** (apex): gated behind three Citadel fragments; at about half health swaps sceptre for sword and becomes more aggressive [S] ([guide](https://metaroad.gg/poe2/bosses/poe2-arbiter-of-ash)). A weapon swap is a phase change a spectator reads instantly.
- PoE2 complaints: near-instant area kills and one-shots [S] ([Steam](https://steamcommunity.com/app/2694490/discussions/0/598513772173235766/?ctp=2)).
- **D4 Uber Andariel**: criticised for three hard phase locks before she may die; players with very high damage say ubers "don't feel like proper bosses", and repeat farming is called boring [S] ([forum](https://us.forums.blizzard.com/en/d4/t/andariel-nah-i-think-ill-pass/212684), [Steam](https://steamcommunity.com/app/2344520/discussions/0/4330852793649107364)). Season 8 reorganised them into Initiate / Greater / Exalted lair tiers [S] ([Sportskeeda](https://www.sportskeeda.com/mmo/diablo-4-lair-boss-rework-explained)).
- **DI**: a public raid boss that heals when players close in made a group quit after 20 minutes [S] ([Galaxus](https://www.galaxus.fr/en/page/diablo-immortal-in-the-test-a-mobile-game-between-hit-and-hell-24038)).
- D3 Greater Rift guardians: enrage-like stacking pressure and huge single telegraphs [M].

### A boss template [P]
| Element | Rule |
|---|---|
| Phases | 3, at 100–70%, 70–35%, 35–0%; each adds one mechanic and changes silhouette, weapon or arena |
| Telegraph | minimum 0.7 s; 1.0–1.5 s for hits above 40% life; 2 s+ for arena-wide, always with a safe spot |
| One-shots | none from full life except a failed, clearly announced "ultimate" at higher difficulties |
| Health gates | soft: at most one phase may be crossed by one burst; during transitions give adds or a dodge puzzle, never 5 s of idle immunity |
| Stagger | a visible second bar; break = 4 s of bonus damage and a slow-mo collapse |
| Enrage | soft ramp (+10% damage and speed each 30 s after target time), shown as the arena visibly closing |
| Checkpoint | at the arena door, under 5 s back, skip intro on retry |
| Arena | round, 18–25 m, at most 2 permanent hazards; hazards are cleared or reused at phase change |

### Watchability [P]
A boss is worth watching when: the pose alone tells you what is coming; the AI **visibly** dodges and punishes (occasionally at the last moment); the arena ends the fight looking wrecked; limbs, armour or weapons break at phase thresholds; and there is a distinct kill animation. Offer a "take over" prompt at each phase ultimate, with a small bonus for a manual perfect dodge, never a requirement.

---

## 4. Difficulty scaling

### Diablo III
- Greater Rift **health ×1.17 per tier**, compounding; +10 tiers = ×4.8; doubles about every 4.4 tiers. **Damage** ×1.13185 (GR1–25), ×1.07177 (26–70), ×1.02337 (71–150) [S] ([Maxroll](https://maxroll.gg/d3/resources/greater-rift-explained), [DiabloBytes](https://www.diablobytes.com/diablo-iii/guides/greater-rifts/)). Monster life +100% per extra party member [S].
- Torment equivalents: T1=GR10, then +3 per level to T6=GR25, then +5 per level to T16=GR75 [S] (same).
- **Torment XVI:** life ≈138,888× Normal, damage ≈647×, gold +7,000%, XP +17,000% [S] ([d3guides](https://www.d3guides.de/en/database/difficulties)); legendary drop +1,221% [S] ([wiki](https://diablo.fandom.com/wiki/Torment_(difficulty))).
- **Paragon:** no level cap; main stat and Vitality +5 per point uncapped, other stats capped at 50 points; past Paragon 800 everything goes to core stats [S] ([d3guides](https://www.d3guides.de/en/database/paragon)). So power from time alone is unbounded and leaderboards reward hours [M/P].
- **Set creep:** set bonuses climbed to many thousands of percent (a player cites "10,000% damage" affixes as a sign balance had gone off the rails; a doubled set multiplier is worth about 4–5 GR tiers) [S] ([forum](https://us.forums.blizzard.com/en/d3/t/remove-the-power-creep-nerf-everything-by-100/2938)). Because HP is exponential, only multiplicative jumps feel like progress, which forces ever-bigger multipliers [P].

### Diablo IV
- World Tiers were replaced by Torment difficulties; Torment I–IV apply −250/−500/−750/−1000 armour and −25/−50/−75/−100% all resist [S] ([Wowhead](https://www.wowhead.com/diablo-4/news/new-difficulty-system-unveiled-diablo-4-patch-2-0-ptr-346346), [GameLeap](https://www.gameleap.com/articles/diablo-4-vessel-of-hatred-all-new-difficulty-settings-expained); 2024 values, V–XII added in 2026).
- Current community figures: Torment I at Pit 10 up to Torment XII at Pit 100; **monster life about +17% and damage about +5% per Pit tier** from 11 to 110 [S] ([d4guides](https://d4guides.gg/en/news/diablo-4-season-16-ancestral-drop-rate-up-to-50-at-the-top)). Sources conflict; one Season 12 observation had each Torment ≈10× health and 2× damage [S].
- **Inflation:** squishes came with Vessel of Hatred and again later, yet players still report billions to trillions of damage, and a level 120→150 gap needing ~4,142× damage [S] ([Icy Veins](https://www.icy-veins.com/d4/news/stat-squish-confirmed-for-vessel-of-hatred/), [forum](https://us.forums.blizzard.com/en/d4/t/season-11-another-stat-squish-needed/234353), [Diabloz 2026](https://www.diabloz.net/2026/08/diablo-4-endgame-damage-gap-thousands-times.html)). A squish resets the display, not the multiplier structure that causes it [P].

### Diablo Immortal
Challenge Rifts: 100 levels, each adding 30 to monster Combat Rating; players report walls (e.g. a sharp jump near CR 230) [S] ([Maxroll test page](https://immortal.test.maxroll.gg/resources/challenge-rifts), [forum](https://us.forums.blizzard.com/en/diablo-immortal/t/challenge-rifts/4216)). A gear-score gate turns skill and build into a number check [P].

### Path of Exile 1 and 2
- PoE1: acts run monster level 1–67, maps 68–84 [S] ([wiki](https://www.poewiki.net/wiki/Monster_level)); T1 maps are level 68 and top maps 81–83 [S]. Life comes from a per-level table; one older page lists 16,161 at level 84 (column unconfirmed, outdated) [S] ([fandom](https://pathofexile.fandom.com/wiki/Monster_level)).
- Map mods make monsters harder and raise item quantity, rarity and pack size: the player chooses risk and is paid for it [S] ([poedb](https://poedb.tw/us/Map)). This is the best difficulty idea in the genre [P].
- Delirium: a fog that adds monsters and layered rewards; Simulacrum is its wave arena, built from splinters [M, splinters S].
- PoE2: Waystones Tier 1–16, area levels 65–80; up to 6 modifiers, each harder monsters and more pack size/rarity/quantity; only the map's main boss drops a higher tier [S] ([Mobalytics](https://mobalytics.gg/poe-2/guides/endgame-progression-asmodeus), [outputlag](https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/)). Sources disagree whether T16 needs corrupting a T15.
- PoE2 tuning lesson: slower combat needs far more precise balance, and GGG admitted some monsters shipped with too much life, "blatant f-ups" [S] ([GameSpot](https://www.gamespot.com/articles/path-of-exile-2-devs-respond-to-unpopular-update-there-were-some-blatant-f-ups/1100-6530736/)).

### Curve comparison (arithmetic)
| Per-tier health growth | ×tier 50 | ×tier 100 | ×tier 150 |
|---|---|---|---|
| 1.17 (D3 GR, D4 Pit) | 2.6e3 | 6.6e6 | 1.7e10 |
| 1.10 | 117 | 1.4e4 | 1.6e6 |
| 1.08 | 47 | 2.2e3 | 1.0e5 |

**Recommended [P]:** health ×1.10 per tier to tier 50, ×1.06 after; damage ×1.05 to 50, ×1.025 after. From tier 1 to 100 health grows about ×2,160 (117 × 18.4), which stays readable. Past tier 20, add difficulty by *behaviour* as well: every 10 tiers add an affix slot, a new enemy attack, shorter (never below 0.5 s) wind-ups, or a boss phase ultimate.

---

## 5. Damage maths

### Buckets
- PoE: all "increased/reduced" add into one pool; every "more/less" multiplies separately. `hit = base × (1 + Σincreased) × Π(1 + more_i)`, then crit [S] ([PoE forum](https://www.pathofexile.com/forum/view-thread/320366), [poe2explained](https://poe2explained.com/mechanics/damage-scaling/)). At +300% increased, another 30% is only +7.5% [S].
- D4 Season of Blood: Vulnerable, Crit and Overpower keep only fixed multiplicative bases (×1.20, ×1.50, ×1.50); their other bonuses became additive [S] ([Blizzard](https://news.blizzard.com/en-us/diablo4/24014289)). D4 marks multiplicative as [x] and additive as [+] [M]: copy this labelling.
- D3: roughly `weapon × (1 + main stat/100) × (1 + critChance × critDamage) × (1 + skill%) × (1 + element%) × (1 + elite%) × set × legendary…` [M]. The multiplicative set and legendary terms are where the billions came from [M/P].

### Crit
`expected = 1 + p_crit × bonus`. D3 base crit bonus +50% with 5% chance [M]; PoE1 base multiplier 150% [M]; PoE2 base crit bonus +100% [M]. Verify all three.

### Defence
| Formula | Source |
|---|---|
| D3 armour DR = A/(A + 50·L); resist DR = R/(R + 5·L); separate sources multiply | [S] ([Diablo wiki](https://www.diablowiki.net/Armor), [Maxroll](https://maxroll.gg/d3/resources/damage-reduction-explained)) |
| D4 (one patch) resist DR = R/(R·10/9 + 1136), armour constant 5678, asymptote 90% | [S] ([Maxroll](https://maxroll.gg/d4/getting-started/defenses-for-beginners)); other guides disagree (85% cap; a different Season 11 curve) |
| D4 total DR = 1 − Π(1 − DR_i), so 20% + 20% = 36% | [S] ([diablo4.gg](https://diablo4.gg/diablo-4-defenses-explained-armor-resistances-damage-reduction/)) |
| PoE1 armour DR = A/(A + 5·hit), cap 90% | [M] |
| PoE2 armour DR = A/(A + 10·hit), one guide says 12; cap 90% | [S] ([Maxroll](https://maxroll.gg/poe2/getting-started/defence-guide)) |
| PoE2 evasion cap 95%, hit chance floor 5% | [S] ([poe2wiki](https://www.poe2wiki.net/wiki/Evasion_rating)) |
| PoE resist cap 75% default, raisable to 90% | [S] ([poewiki](https://www.poewiki.net/wiki/Resistance)) |

Two shapes of armour: **level-based** (A/(A+kL): a sheet number that decays as you level) and **hit-based** (A/(A+k·hit): strong against swarms, weak against slams). Hit-based suits a game with telegraphed boss hits [P].

### Keeping numbers sane [P]
1. `damage = base(itemLevel) × (1 + Σinc) × Π more × critFactor × vulnerability`.
2. Cap "more" sources by structure: at most 1 from the set, 1 from a legendary pair, 1 from the spell-tree keystone, 2 from support nodes. Each ≤ ×1.6, set ≤ ×2.5. Worst case 2.5×1.6^4 ≈ ×16.
3. Item base grows about 1.04–1.06 per item level with a hard item-level cap; endgame growth is sideways (new effects), not upwards.
4. Post-cap progression is capped or logarithmic, e.g. bonus = 1% × √points.
5. Display K/M/B; budget that a best-geared hit stays under about 10 million.
6. Ship a headless simulator: every class × every set × tiers 1, 25, 50, 100; fail the build if TTK spread between best and worst intended build exceeds 3×.

---

## 6. Area events and map systems

| System | Player does | Why fun | What went wrong |
|---|---|---|---|
| PoE Breach | Touches a hand; kills inside an expanding rift on a timer | Chasing the edge, density spike; PoE2 players call it most rewarding [S] | Swarms and clutter in tight spaces [S] ([forum](https://www.pathofexile.com/forum/view-thread/3628523)) |
| PoE Ritual | Clears circles around altars, spends Tribute in a shop [S] | Choose your reward; replay the fight | Weak rewards, swarm traps [S] ([forum](https://www.pathofexile.com/forum/view-thread/3711696)) |
| PoE Expedition | Places explosive chains over remnants, trades artifacts [S] | A planning puzzle with self-chosen risk | Loot blends into floor clutter [S]; stopping to read mods [M] |
| PoE Delirium | Walks into a fog, runs before it ends | Push-your-luck distance | "Just fog and more mobs"; unclear reward button [S] |
| PoE Simulacrum | Survives waves in an arena | A build exam | Splinters too scarce in PoE2 [S] |
| PoE Harvest | Grows plots, fights, takes Lifeforce [S] | Deterministic crafting | Called the most controversial league ever [S]; garden busywork and trading [M] |
| PoE Essence | Breaks crystals off a frozen rare [S] | You see the reward before the fight | Big spikes from modded rare [M] |
| PoE Strongbox | Opens a chest that spawns waves [S] | Opt-in ambush | Surprise deaths [M] |
| PoE Legion | Frees frozen army, hits them before the timer ends [S] | Pick which statues to wake; huge payoff | Visual noise, sudden deaths [M] |
| PoE Ultimatum | Stacks a penalty each round for more loot [S] | Clear cash-out tension | Death loses all [M] |
| PoE/D3 Shrines, pylons | Clicks for a short huge buff [S] | Instant power fantasy, carry it to the next pack | GR pylon luck decides pushes [M] |
| D4 Helltide | Farms Cinders in a zone, opens Tortured Gifts | Visible savings towards a chest | Cinders expire, sparse density [S] ([forum](https://us.forums.blizzard.com/en/d4/t/we-need-additional-ways-to-spend-helltide-cinders/208801)) |
| D4 Infernal Hordes | Waves, picks a modifier between, spends Aether | Build your own difficulty | Too long for reward, dull choices [S] ([forum](https://us.forums.blizzard.com/en/d4/t/infernal-hordes-take-too-long-and-are-never-worth-it/252172)); reworked in Season 10 [S] |
| D4 Cellars | Ducks into a tiny side room, one fight [M] | Cheap surprise | Samey, skippable [M] |
| D3 Bounties | Does 5 tasks per act for a cache | Clear checklist | "Chores" done only for fragments [S] ([forum](https://us.battle.net/forums/en/d3/topic/12506421771)) |
| D3 Treasure goblin | Chases a fleeing loot bag | Greed plus urgency, great to watch | Goblin packs overwhelming [S]; DI goblin loot disappointing [S] ([forum](https://us.forums.blizzard.com/en/d3/t/di-goblins-and-bounty-rewards-are-a-disappointment/53447)) |
| DI Warbands | Groups with others for weekly content [M] | Small social team | Forced grouping, hard to form [S] ([review](https://us.forums.blizzard.com/en/d3/t/immortal-review-from-a-former-di-fan/51992)) |

PoE1's 3.30 update reportedly stopped many league mechanics spawning at random; players now choose them at the map device [S] ([patch notes](https://www.pathofexile.com/forum/view-thread/4013680)). **Player-chosen events beat random clutter** [P].

For auto-play [P]: every event needs (a) a policy setting (always / if safe / skip / ask me), (b) a camera moment, (c) one optional manual micro-game that pays about 20% more.

## 7. Research on difficulty and auto-play
- Hunicke 2005: crude dynamic adjustment can raise familiar players' enjoyment; no significant link for novices [S] ([ACM](https://dl.acm.org/doi/pdf/10.1145/1178477.1178573)).
- Tower-defence study (N=121): an easier mode raised competence, which raised enjoyment [S] ([Schmierbach et al.](https://econtent.hogrefe.com/doi/10.1027/1864-1105/a000120)).
- A pre-registered study found difficulty–skill balance did not reliably affect engagement or enjoyment [S] ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9890114/)). So do not rubber-band secretly; let players choose [P].
- A survey of Korean mobile gamers: about 62% used autoplay, with mixed attitudes [S] ([paper](https://www.researchgate.net/publication/344027662)). Idle-game scholarship treats the player as a watcher who still needs reasons to reinvest [S] ([Game Studies](https://gamestudies.org/2601/articles/mullally/)).

---

## Twenty rules a new game should follow, and ten traps

### Rules [P]
1. Hit stop per actor, with a global budget.
2. Design hit stop, sound and camera together.
3. Tune feedback to "high", not "extreme"; scale down as density rises.
4. Enemy danger is drawn on the ground and in the pose before it lands.
5. Silhouette identifies role at phone size.
6. Pack = anchor + ranged threat + fodder + at most one priority target.
7. One affix = one effect, shown by name and by visual.
8. At most one hard-CC and one defensive affix per elite; keep a banned-pair list.
9. No affix switches off a resource, range band, healing or damage type outright.
10. Auto-play has a scripted answer to every affix and boss move.
11. Bosses: three phases, each visibly different, no idle immunity.
12. Retry in under 5 seconds.
13. The player chooses extra danger and sees the extra pay before accepting.
14. Health grows gently by tier; late difficulty comes from new behaviour.
15. Damage growth slower than health growth, and telegraphs never below 0.5 s.
16. All "more" multipliers are counted, capped and labelled.
17. Set bonuses change how a skill behaves; raw multiplier is secondary.
18. A death screen names what killed you, with damage type and amount, and offers a fix.
19. Every event has an auto-play policy and a visible reward up front.
20. Simulate all builds against all tiers before shipping numbers.

### Traps [P]
1. Exponential health with multiplicative gear: billions, then squishes.
2. Bundled hidden affixes (Archnemesis).
3. Affixes that stop you playing (resource burn, reflect, healing block).
4. Phase locks that make strong builds wait (Andariel).
5. One-shots with no readable cause.
6. Walking between packs (Helltide density complaint).
7. Rewards that arrive as floor clutter or weak shop items.
8. Currencies that expire unspent.
9. Gear-score walls replacing build and play.
10. Uncapped time-based stats (Paragon) that make the ladder about hours.

---

## Sources and what each was worth

All read only as search summaries. "High / medium / low" is how much weight I would put on it.

| Source | Type | Worth |
|---|---|---|
| [arXiv 2208.06155](https://arxiv.org/abs/2208.06155) | paper | High: what creates impact |
| [arXiv 2011.09201](https://arxiv.org/pdf/2011.09201) | survey | Medium: framing |
| [Kao 2020](https://www.sciencedirect.com/science/article/pii/S1875952118300879) / [CHI 2024](https://dl.acm.org/doi/fullHtml/10.1145/3613904.3642656) | papers | High: limits of juice |
| [Hunicke 2005](https://dl.acm.org/doi/pdf/10.1145/1178477.1178573) | paper | Medium |
| [Schmierbach](https://econtent.hogrefe.com/doi/10.1027/1864-1105/a000120), [PMC9890114](https://pmc.ncbi.nlm.nih.gov/articles/PMC9890114/) | papers | Medium: mixed evidence |
| [Autoplay survey](https://www.researchgate.net/publication/344027662), [Game Studies](https://gamestudies.org/2601/articles/mullally/) | papers | Medium: auto-play audience |
| [Cheng GDC 2013](https://www.gamedeveloper.com/design/video-iterating-on-i-diablo-iii-i-s-game-systems) | talk listing | Medium: outline only, watch it |
| [D3 ragdoll slides](https://www.slideshare.net/agebreak/gdc2012-3-ragdolls) | GDC slides | High for death physics |
| [Gameranx art talk](https://gameranx.com/features/id/5666/article/gdc-2012-the-art-of-diablo-iii/) | write-up | Medium |
| [GamesBeat corpses](https://gamesbeat.com/creating-corpses-making-bodies-matter-in-diablo-3/) | write-up | Medium |
| [Maxroll PoE2 interview](https://maxroll.gg/poe/news/pax-west-path-of-exile-2-interview-with-jonathan-rogers), [mmorpg.com](https://www.mmorpg.com/interviews/interview-path-of-exile-2-dev-explains-how-the-sequel-going-stand-alone-led-to-a-better-game-2000132803), [GameSpot](https://www.gamespot.com/articles/path-of-exile-2-devs-respond-to-unpopular-update-there-were-some-blatant-f-ups/1100-6530736/) | developer quotes | High for intent |
| [GGG 3.20 manifesto](https://steamcommunity.com/games/238960/announcements/detail/3444719198700219528), [PCGamesN](https://www.pcgamesn.com/path-of-exile/3-20-archnemesis) | developer + press | High: affix failure |
| [D4 S11 recap](https://www.purediablo.com/diablo-4-season-11-developer-chat-recap), [Blizzard Season of Blood](https://news.blizzard.com/en-us/diablo4/24014289) | developer | High |
| [D3 2.4.0 PTR notes](https://news.blizzard.com/en-gb/article/19941042/patch-2-4-0-ptr-patch-notes) | official | Medium |
| [Maxroll GR](https://maxroll.gg/d3/resources/greater-rift-explained), [d3guides](https://www.d3guides.de/en/database/difficulties) | data | High: exact curves |
| [Diablo wikis](https://diablo.fandom.com/wiki/Monster_Traits_(Diablo_III)), [poewiki](https://www.poewiki.net/wiki/Armour) | wikis | Medium, check dates |
| [d4guides](https://d4guides.gg/en/news/diablo-4-season-16-ancestral-drop-rate-up-to-50-at-the-top), [Diabloz](https://www.diabloz.net/2026/08/diablo-4-endgame-damage-gap-thousands-times.html) | fan sites | Low–medium |
| PoE2 and D4 Blizzard/GGG/Steam forums (linked inline) | player posts | Low as fact, useful as complaint signal |
| Hit-stop tutorial blogs | blogs | Low: starting values only |

**Not found, worth a follow-up with page access:** Mosqueira's GDC 2015 Reaper of Souls talk ([Vault](https://www.gdcvault.com/play/1021776/Against-the-Burning-Hells-Diablo)); Chris Wilson's GDC 2019 talk ([video](https://www.youtube.com/watch?v=tmuy9fyNUjY)); PoE monster life by level; studio TTK targets; D4 Pit official scaling.
