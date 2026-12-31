# Phone and tablet as host, round 2: the Character Artist

Judged from pictures only. Sheet: `css/party.css`. The px are those of the picture named.

The old musts: (a) 1, content cut by the lower iron: gone. (c) 1, last buttons outside the frame: gone. (c) 2, the list with two left edges: gone.
One new must in (d), at a width that was not judged in round 1.

### (a) The two menus (lan, online): 8 APPROVE
Works: Back stands whole above the iron in all three shapes, the LAN menu fits whole on its side, and the boxes to tick are iron and no longer white.
1. [should] `host_land_online` x 109-735, y 290-306: the fade of the foot runs through the password field, so the field has no lower edge, and nothing shows that the code and Join follow below. The guide lets a fade begin only where a line ends → give the foot of this panel an edge instead of a fade (`border-top:1px solid var(--edge)`, plain `var(--deep)` ground), and put the public-list box and the password side by side in one row when `max-height:520px`: the row of code and Join then comes up into the picture.

### (b) The hall with the invite badge (hall, hallfull): 8.5 APPROVE
Works: the letters now have 10 px of air on both sides, the head stays free, and full or not full moves nothing else.
1. [should] `host_ipad_hall` x 430-440, y 31 (also `host_iphone_hall` x 240-247, y 33): the long tail of Cinzel's Q runs under the next sign, and "TMHQ P95K" reads as "TMHQ_P95K". This is a code that people type → set the code alone in `Alegreya Sans` 700, as the panel already does.

### (c) The invite panel (invite, invitefull, fightpanel): 8 APPROVE
Works: the way on and the way out are always in sight, picture and list stand in two clean columns, one red plate at a time when the party is full, and "Your party" can be read.
1. [should] `host_land_invitefull`, `_fightpanel` x 298-732, y 299-303: with four players only 4 px of the upper iron of the next two buttons look out over the foot. They read as a stray second rail, and Copy, Lock, Hide and the warning to keep the game on screen are below without any other sign → code and "Public party" go into column 1 over the picture (45 + 160 px, y 77-282). The list then begins at y 77 and the first row of buttons stands whole over the foot.
2. [should] `host_iphone_invitefull`, `_fightpanel` y 527-551: STILL the first row's "Ready" and "Remove" stand 4 to 7 px right of those below (281 against 277, 225 against 218), and the name breaks after a hanging dot → `.v2kick{flex:0 0 auto}`, state and deed with a fixed width, the class in its own `span` with `white-space:nowrap` and the dot inside it.
3. [should] `host_land_*` x 109-279, y 290-297: the fade greys the lower edge of the code picture. Reported as cured with 160 px; that is not in these pictures → take one new picture and look.

### (d) The party badge in a fight (fight, badge_*): 7.5 REJECT
Works: the badge itself is right in every shape: "148 ms" has air, "Waiting for host..." stands in one line, no dark fringe outside the iron.
1. [must] `badge_360x740` and `badge_360x740_says` x 188, y 20-55: the badge's own rule for narrow phones slices the hero's block. "Maximilian Ashes" ends in the middle of the H ("Maximilian ASI"), and "Halo" ends in the middle of its o, which happens to every hero whatever the name. With the message up, it is cut although no badge stands there → under 390 px: hide the ms, `.partyBadge{width:48px}`, `.tl{max-width:calc(100vw - 168px)}`; `.who b{font-size:12px; min-width:0; overflow:hidden; text-overflow:ellipsis}`; make the gauge about 10 px shorter so that "Halo" ends before the limit; and add `.v2says` to the `:not()` of both rules, so that the block is whole while the message stands below.
2. [should] `badge_740x360_says` x 470-500, y 107-109: the plate stands 2 to 3 px under the thorns of the guardian's skull and looks hung on it → `top:calc(var(--st) + 114px)`.

Not on trial, told again: in `badge_1112x834` the guardian's bar lies over the bag's seal (x 728-790, y 40-65).

## Across all of them
1. On a phone on its side the pinned foot cuts whatever happens to lie there (a field, a row of buttons). Let the content end on a whole row, or give the foot a clear edge.
