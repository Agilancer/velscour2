# Armed and stowed movement review, 28 December 2026

The owner requested two critics. Two independent AI reviewers examined the actual game rigs in the offline renderer, one for model silhouettes and gear contact, one for animation. Neither has verified human credentials. Both approved the poses and sampled exchanges below after revision. This first pass began with the Ranger. The wider animation review follows below.

The cameras cover eight directions at 45° intervals, directly overhead and an elevated isometric view. Each hero was shown armed and stowed, standing, walking and running, plus a sample attack. The Ranger also has four release poses, a guard and nine outfit comparisons. This first pass used representative equipment and actions.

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

## Expanded animation review

Four fresh AI reviewers took two senior modeling perspectives and two junior modeling and animation perspectives. They studied the class silhouettes and movement references from Diablo IV and Path of Exile 2, focusing on how an equipped character reads from above, what supports the weapon's weight, and how the resting hand changes after a weapon is put away. No outside character assets or motion data were imported. These are AI critiques without verified professional tenure.

For each of the twenty playable classes we enumerated the rig clips, learned each class skill and its follow-ups, learned both sign gestures and exercised forward, backward, left and right travel. The 1,783 entries contain 574 core clips, 809 skill motions including variants, 40 signs and 360 directional walks, runs and idles in both equipment states. Several actions share motion. The 720 base class skills are included in that count.

Each entry was rendered at six moments from 16 bearings spaced 22.5° apart, two high diagonals, directly overhead and the elevated game camera. The 213,960 samples include contacts and recovery poses. Reviewers screened condensed sheets covering the entries, enlarged questionable poses and examined seven full 20-view rows for each hero. They checked the changed rows again after revisions. The offline renderer uses the actual rigs and game meshes. The stills do not certify every intermediate frame, equipment combination, temporary prop, gameplay effect or collision. The test scene is separate from a live phone run of the game.

### What changed after review

All four additional reviewers approved all twenty heroes for gameplay-scale playtesting. The observations below include remaining limitations. Approval does not imply perfect scores.

| Hero | Review outcome |
| --- | --- |
| Ranger | The four releases stay distinct. Bow and quiver briefly align with the face from some angles during the exchange. |
| Paladin | The sun shield protects the ribs without hiding the mace. A longer settling motion could convey more weight. |
| Wizard | The book stays closer to the body at speed. The drinking animation relies on the staff effect. |
| Necromancer | The low wand and closer skull separate a running stride from a summoning pose. |
| Barbarian | Drove the hips and sternum toward the target. Lowered the second axe. The drinking hand clears and regains its axe even if interrupted. |
| Dragoon | Added forward weight to the thrust. Shield and wings still overlap from the high rear. |
| Totem Master | The planted staff reads well. The smaller totem can blend with the cloak. |
| Death Knight | The raised running grip overextended the other wrist. Settling the blade at a shallower angle cleared the wrist test. |
| Arcane Sorcerer | The orb stays outside the cheek. The wand trace in Heaven’s Map is deliberately subtle. |
| Carrion Witch | Shortened the airborne stride and delayed the lantern arm. Check the lantern in a live stop and turn. |
| Bard | Two reviewers requested a stronger strum. Lifted and tilted the lute and opened the elbow. The light sleeves still reduce contrast. |
| Slime Lord | The jar sits lower at contact so its lid clears the crown. |
| Boomerang Knight | Gave the two hands different carrying heights. The tips briefly align in profile. |
| Lancer | Lowered the shield and added weight to the leading knee. Some side views still favor the tower shield. |
| Dragon Knight | Pulled the shield closer on the run. The shared charge is a held guard, distinct from Dragon Charge. |
| Gunner | The two barrels now separate through recoil. The heaviest shot could use more knee compression. |
| Monk | The closer book carry preserves the leg silhouette in kicks. |
| Rogue | A deeper planted lunge and diagonally raised rear dagger cleared the earlier revision request. Thin edges disappear at some rear angles. |
| Ninja | The low run, trailing scarf and carried blade remain readable after the shared changes. |
| Vampire | The fencing lunge contrasts with the controlled walk. Check the cup through a full-speed direction change. |

The rig checks in `tools/tests/whole.mjs` sample the 1,423 non-travel entries at 30 and 60 fps. The separate wrist suite covers 1,281 movements. The final roster sweep reported zero wrist failures. The travel regression also checks the Barbarian drinking hand through normal completion and attack interruption.
