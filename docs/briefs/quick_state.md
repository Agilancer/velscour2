# The quick pass: where it stands

**What the owner decided on 27 December 2026.** First every place of the world gets a version one can play, then the critics go through them one by one: *"How about you do a quick once over of all the areas, then start doing the critics, just so there's something to play in those areas."* And: *"Make sure the levels have cool stairs and verticality to them"*, the finished places too.

**Paused on 27 December 2026 with 86 of 235 done; next: `lashed_convoy` `coral_cathedral` `kraken_trench` `red_tide` `leper_isle`.** **Order for the builders:** [`bare_draft.md`](bare_draft.md), for the tools [`quick_land.md`](quick_land.md). **Which places are done** is not written here, because twenty builders would write it at once: a place that has a line in `src/data/places.js` can be played. All that came from this pass carries the sentence *"No critic has seen this place"* in its chapter of [`../BESTIARY.md`](../BESTIARY.md).

## How it is divided

One builder takes one batch: three or four places next to each other on the road, in a worktree and on a branch of its own (`claude/quick-<number>`), one place after the other, each merged as soon as it can be played. Regions in the order of the road. Towns are laid out by hand like Herrington Hollow and come after the places round them.

| Region | Town | Batches |
|---|---|---|
| **The Dark Forest** ([cards](darkforest_cards.md)) | `lantern_eaves` 9 | 1: `black_wood` `moon_eater_hunt` `charcoal_camp` `trial_glades`<br>2: `bandit_stockade` `antler_court` `rootmaze` `widows_canopy`<br>3: `gallows_oak` `witchlight_hollow` `moth_cathedral`<br>4: `stag_kings_barrow` `labyrinth_green` `fairy_ring` `heart_of_forest` |
| **The Fen** ([cards](fen_cards.md)) | `stiltwick` 16 | 5: `reedmaze` `leechwater` `sunken_village` `gallowmarsh`<br>6: `blackfen_hold` `swamp_abbey` `plague_sewers` `fetid_culverts` `alchemist_cellars`<br>7: `beak_rookery` `serpent_sepulcher` `drowned_precipice` `flooded_crypts`<br>8: `mire_mother_hunt` `ten_floodgates` `hexenmere` `regents_chair` |
| **The Sand** ([cards](sand_cards.md)) | `sunscorch_oasis` 23 | 9: `caravan_road` `golden_expanse` `emerald_mirage` `pyramid_khepra`<br>10: `red_erg` `red_canyon_tombs` `salt_flats` `sunscar_citadel`<br>11: `gypsum_sea` `copper_ziggurat` `amber_wastes`<br>12: `sunless_temple` `astronomy_halls` `moonlit_barrens` `black_glass`<br>13: `bone_wastes` `scarab_hunt` `storm_sands` `throne_of_ten` |
| **The Seas** ([cards](seas_cards.md)) | `ninth_bell` 31 | 14: `dawnwake` `wreckers_cove` `gullwrack_light` `hanged_fleet`<br>15: `lashed_convoy` `siren_reef` `coral_cathedral`<br>16: `kraken_trench` `red_tide` `leper_isle` `cinder_isle`<br>17: `lighthouse_dead` `treasure_wreck` `sunken_bell_tower`<br>18: `iron_leviathan` `maelstrom` `sunken_crypt` `the_lightless` |
| **The Deep** ([cards](deep_cards.md)) | `blackwick_junction` 38 | 19: `rail_mines` `hollowmere_halt` `crystal_caverns` `shardfall_rift`<br>20: `mirror_halls` `depths_edge` `rustvein` `gilded_tomb` `verdigris_grotto`<br>21: `gilded_abyss` `goldspire` `hundred_legs_hunt` `burning_river_wall`<br>22: `molten_depths` `moonwell` `obsidian_vault` `first_furnace` |
| **The Peaks** ([cards](peaks_cards.md)) | `bellmourn` 46 | 23: `white_waste` `coldharbour` `frostmane_hunt` `mountainside`<br>24: `ice_fishers` `rimefall_chasm` `hoarfrost_bastion`<br>25: `snowy_summit` `border_fort` `everfrost_palace` `frozen_garden`<br>26: `rimeglass_tower` `storm_crags` `drake_hunt`<br>27: `wind_monastery` `silent_pass` `pass_fortress` `highest_bell` |
| **The Marches** ([cards](marches_cards.md)) | `broken_banner` 54 | 28: `no_kings_land` `ironcrown` `endless_siege` `red_badlands`<br>29: `ashen_wastes` `castle_morvane` `crossing_saint_vey` `haunted_library` `bloodstone_spire`<br>30: `cinderhold` `quiet_wing` `shattered_citadel` `solenne_palace`<br>31: `gaol_marches` `field_of_standards` `phobos_road` `war_itself` |
| **Phobos** ([cards](phobos_cards.md)) | `pennyless` 61, `quiet_watch` 67 | 32: `marches_gate` `cinder_quarter` `rookeries` `bone_yards`<br>33: `chainmarket` `drowned_wharf` `tanners_steps` `undercroft` `barracks_ward`<br>34: `mages_rise` `kings_mile` `bride_gaol` `dukes_row`<br>35: `city_wall` `phobos_marches` `cinder_spires` `castle_approach` |
| **The Sky** ([cards](sky_cards.md)) | `cloudharbour` 69 | 36: `dead_armada` `sky_circus` `serpentine_tower` `gale_rigging`<br>37: `cloud_kraken` `storm_spire` `stormbreak_bastion` `islands_adrift`<br>38: `phoenix_hunt` `titan_wake` `cloudbreak_cloister` `clockwork_moon` `star_wreck`<br>39: `pearl_gates` `empyrean_citadel` `choir_of_none` `astral_plane`<br>40: `library_of_stars` `comet_road` `heralds_ship` `silent_throne` |
| **Hell** ([cards](hell_cards.md)) | `last_candle` 77 | 41: `wound_edge` `infernal_plain` `flesh_pits` `blood_tide`<br>42: `halls_of_blood` `communion_deep` `shadow_labyrinth` `pandemonium` `arena_of_teeth`<br>43: `contract_archive` `abyssal_chasm` `starless_rift` `obsidian_coil`<br>44: `void_sanctum` `saint_furnace` `hell_siege` `cellar_door` |
| **The Castle** ([cards](castle_cards.md)) | `ashwardens` 87 | 45: `lower_ward` `oubliettes` `castle_armoury` `great_hall`<br>46: `portrait_gallery` `ancient_library` `castle_menagerie`<br>47: `castle_sanctuaries` `treasury_velscour` `ember_storm_spires` `bone_blood_spires`<br>48: `throne_antechambers` `last_stair` |
| **The Breach** ([cards](breach_cards.md)) | `tessariels_keep` 100 | 49: `altar_of_heresy` `hunt_board` `map_of_ash` `abyssal_rifts` `veilscar_march`<br>50: `elder_dragons` `hall_of_lords` `world_eater` `unbound` |

## What a quick place leaves out, on purpose

- **Ship battles, trains, sieges, climbs and hunts** are first rolled like any other area, in the dress of their kind: decks and planks over the water, cars in a row, walls and breaches, ledges that go up all the way, a wide hunting ground with one great beast. The scenario of its own (as `briefs/train.md` or `briefs/siege_state.md` tell it) comes with the critics' pass.
- Of the card's foes five and the guardian; of its rooms seven or eight; its rule in the simplest form.
- No critic, no fine work on faces and hands.

## Afterwards

The three critics, place by place in the order of the road, beginning with the six of the Vale that were merged before they were through: Drownmill, the Bellfounder's Yard, the Hanging Ossuary, the Sealed Sanctuary, the Abandoned Barracks, the Altar Beneath the Meat. Then the stairs themselves, which no critic has seen either.

**Taken by another session** (quests, branch `claude/quests-epic`, 27 December 2026): the town `bellmourn` (with `src/lands/quicktown.js`) and the arena `throne_above`. Do not begin them here.
