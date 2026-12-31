### party badge in a fight (badge_*, nine sizes): 8 APPROVE
Works: the old [must] is gone: at 360 and 375 px "Maximilian Ashes" and "Halo" stand whole beside the badge (15 px of air at 360, 30 px at 375), with a message up the name has its full size again, and the message stands in one line on all nine sizes and touches nothing.
1. [should] `badge_360x740`, `badge_375x667` x 75-188, y 21-34: the name is set at 12 px, one under the 13 px that `docs/style/interface.md` allows for anything one reads; it is legible, but the room is there → `.who .nm { font-size:13px }` in `css/party.css` line 73: this name then ends at about x 197, 6 px before the badge at 360 and 21 px at 375. Look at a name of 18 letters, the longest allowed, as well: by the numbers it ends in dots at 360, which is acceptable; these pictures do not show it.
2. [should] `badge_360x740` x 207-244, y 17-27: the Y of "Party" stands 1 px from the right iron, with 2 px on the left → 11 px for this word (the guide allows 11 to 12 in a badge), or the badge 54 px wide if the name stays at 12.
3. [should] `badge_360x740` x 75-175, y 30-44: 15 px between the name and its gauge, against 7 px at 375, so the two fall apart and the name jumps when a message comes and goes; it looks like an empty second row of the wrapping `.who` → `flex-wrap:nowrap` on `.who` in the same rule.
4. [should] `badge_1112x834`, `badge_1112x834_says` x 728-797, y 32-60: the guardian's bar lies over the lower edge of the bag button and its skull over the rim of the book (older than this work, not the badge's fault) → end the bar 8 px before the bag. The badge itself is clear of the lowest spike by 7 px.
5. [should] `badge_375x667_says` x 234-252, y 172-177: 4 px between the lowest spike and the message, likewise at 360 and 390x664 → top +180 px instead of +176.

### invite panel, the code picture at 160 px (host_land_invitefull, host_land_invite): 8 APPROVE, (c) stands
Works: the picture is 160 px (x 109-268, y 125-284), its white edge is clean all round, no grey lower edge any more, and it ends about 12 px above the fade; all four players stand whole beside it.
1. [should] STILL `host_land_invitefull` x 298-732, y 299-302: the upper 2 to 3 px of the next row of buttons look out as two stray grey lines → code and "Public party" in one line, so that a readable piece of the buttons shows, or let the fade begin at the last line of the list.

## Across all of them
1. [should] What the guardian's bar meets at its ends is still tight: buttons under it at 1112x834, 4 px to the message on upright phones.
2. [should] On narrow phones type was made smaller than the guide allows although there was room for one step more.
