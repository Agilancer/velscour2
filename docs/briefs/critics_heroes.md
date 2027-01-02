# The brief for the five critics of a hero

The same for all five; whoever calls them adds the hero, the number of the round, what is known and accepted, and whether it is a first or a second look. Used in round 16 (Gunner, Barbarian, Wizard, Slime Lord).

Sheets: .lab/sheets/<hero>/ : k_<Deed>.jpg one a deed (every blow, hurt, death, rest and skill), 9 rows one under the other: 01 front, 02 to 08 round the body, 09 from straight above; 12 moments, the second stands in each picture; the hit in red; the yellow line is the way of the weapon's head, the blue one that of the left hand. Ways of going: f_stand, f_walk, f_run, f_peacestand, f_peacewalk, f_peace (the run at peace); they have more rows: 01 to 08 and 13 (from above) count, the rest is an extra for a doubt.
Large: .lab/sheets/raw/<hero>_k_<Deed>/<hero>.jpg : cut out with Python and Pillow what is doubtful.
Clay without paint: .lab/clay2/<hero>/<hero>.jpg (near), .lab/clay2/<hero>_lod/<hero>.jpg (as phones draw it), hands .lab/clay2/<hero>_g/<hero>.jpg (they hold nothing there).
Every sheet is opened WHOLE, all eight sides and the one from above, front first; crops only on top of that, never instead. Evenly spaced pictures can miss a hit: where one matters, film it closely yourself: in the repository root `bash tools/motion/lab/hero.sh <hero> "Deed:from:to"` writes .lab/sheets/<hero>/b_<Deed>.jpg (one at a time). A must is what you would send back; a should is a wish.
Each fault: `[must|should] row | deed @ second: what is wrong -> how many degrees, centimetres or seconds`.
Gate: 8.0 or more, APPROVE, no must (the Rogue: 9.0). Be strict; the owner looks at these himself.
Law of the weapons (the owner, 30 December 2026): at the hit and after it the business end meets the foe, who stands 1.7 m before him, 1.15 m high at the breast: the edge of an axe or sword, the point of a lance, the head of a mace, the muzzle of a pistol at the shot (the recoil lifts it afterwards); no joint beyond what a body can do; nobody crouches at rest; no weapon bends, hops or goes through its man; no stillness over .3 s in a deed.
What was made by hand and not by the owner's recordings stands at the end of docs/briefs/clips/<hero>.md.
Change no file of the game. Write the verdict to docs/critics/ual_overhaul/round<N>/<hero>_<critic>.md . No names of AI models in it. Report in 120 words: mark, APPROVE or REJECT, the musts.
