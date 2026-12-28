# Armed and stowed movement review, 28 December 2026

The owner requested two critics. Two independent AI reviewers examined the actual game rigs in the offline renderer, one for model silhouettes and gear contact, one for animation. Neither has verified human credentials. Both approved the poses and sampled exchanges below after revision. This record covers the requested two reviews and has no third score.

The cameras cover eight directions at 45° intervals, directly overhead and an elevated isometric view. Each hero was shown armed and stowed, standing, walking and running, plus a sample attack. The Ranger also has four release poses, a guard and nine outfit comparisons. The scope excludes exhaustive armor permutations, every skill from every angle and live WebGL or phone playback.

| Hero | Model review | Motion review |
| --- | --- | --- |
| Ranger | Bow reseated against the quiver | Level head and repeatable cheek anchor |
| Paladin | Shield rests flat on the back | Shield leads the balanced stance |
| Wizard | Staff and book tucked in | Raised staff clears the face |
| Necromancer | Wand and skull stay distinct | Restrained torso above the spell hand |
| Barbarian | Crossed axe hafts moved in | Broad steps support heavy arm swings |
| Dragoon | Shield seated between wing roots | Palm follows the shield, spear slides along the grip |
| Totem Master | Club fitted against cloak | Upright lift suggests weight |
| Death Knight | Sword seated at the shoulder | Hilt follows the fingers around the hip |
| Arcane Sorcerer | Orb clears the headdress | Orb and wand travel separately |
| Carrion Witch | Lantern pulled alongside the crook | Crook clears her face |
| Bard | Lute reads against the cape | Lower transfer clears the head |
| Slime Lord | Jar balances the mace | Weight shift preserves offhand visibility |
| Boomerang Knight | Blades stacked closer together | Both hooks pass at waist height |
| Lancer | Shield braced, lance offset | Shaft slides in the grip and clears the floor |
| Dragon Knight | Sword and shield closer to the back | Both arms track the moving grips |
| Gunner | Pistols seated at the belt | Hands rest near the draw |
| Monk | Staff and book close to the robes | Centered body and vertical staff |
| Rogue | Knives drawn closer to the belt | Compact draw and light stride |
| Ninja | Scabbard clear of scarf | Upright rest into low run |
| Vampire | Goblet tucked alongside rapier | Blade and cup travel on separate arcs |

The model reviewer flagged 13 stowed loadouts in the first round. The motion reviewer flagged long weapons, paired blades and props sweeping through the face or torso. Both rechecked the revisions. A further close-up pass on the greatsword, sword and two polearms found that the hands fell short midway through stowing. At 45% of the mount blend, the distance from finger root to weapon axis went from 16, 20, 31 and 33 cm to 3, 2, 2 and 2 cm for Death Knight, Dragon Knight, Lancer and Dragoon respectively. The Lancer's sampled minimum clearance was 26 cm during draw and 25 cm during stow. Both reviewers approved this last change.

Run `node tools/tests/travel.mjs` for stow, draw, interrupted attacks, grip checks, lance clearance and 36 Ranger releases. The four basic shots retain their cast events. Across the nine equipment cases, the largest measured errors at full draw were 1.3 cm at the cheek and 1.2° from the forward line.
