# The veil, round 1: the interface designer

Judged from the pictures in `court` and by reading the code. Nothing was run: what is marked *(read)* was found in the code and not reproduced in the game.
Not shown, so not judged by eye: the faded screen upright and on a desk, the settings upright and on a desk, anything with a foe or a critter in the picture, a real (not a dummy) question, a real phone.

| Part | Mark | Verdict |
|---|---|---|
| Lock | 7 | REJECT |
| Fading | 7 | REJECT |
| Settings | 6 | REJECT |
| Tapping and outline | 7 | REJECT |

## Lock: 7, REJECT

**Works.** The open lock reads as a small seal on the shoulder of Auto at all three sizes. Shut, it is red, closed and already lies in the lower right corner, 40 px from both edges on a phone and 30 px on a desk, out of the middle and clear of the question's cards in every picture. Changing shape and colour together is right. No way was found to get stuck: Auto off, leaving for the hall and turning the phone all release or re-place it, and a tap that does nothing makes it flare.

- **must: conversation leaks through the lock** *(read)*. `#ui.locked` shuts only what is inside `.play`. `.speech` and `.scroll` stand outside it with `pointer-events: auto`. A stray touch skips a line or puts a letter away, and a palm that rests there for .52 s skips to the end of the talk (`questhud.js`, `tapped(true)`). Fix: while locked no touch on the plate or the letter; only `.qopts button` and `.vask button` stay live. Make sure an untouched letter still goes by itself.
- **must: Ctrl+L and Cmd+L lock the game** *(read)*. `Veil.key` takes `KeyL` before it looks at modifiers, and these are the browser's own keys for the address line. Fix: leave at once if `ctrlKey`, `metaKey` or `altKey` is down.
- **must: the lock takes a bite out of Auto.** It feels 44 px and its middle lies about 40 px from Auto's, whose radius is about 28: the upper right of Auto, some 10 px deep, locks instead of switching Auto off. That is the accidental lock. Fix: let the feeling area grow only away from Auto (shift the `::before` outwards), or push the lock out until the two areas only touch.
- should: one brush unlocks it, in the corner where the right hand holds a phone on its side. Ask for a press of about .4 s with the ring filling, or a second tap within 2 s; a short tap flares the lock and says "Hold to unlock". Ask the owner, who wanted a press.
- should: on a desk the shut lock is smaller (30 px) than on a phone (40): `[data-by=keys] .lock` comes later than `.locked .lock` and wins. Exempt `.locked`. It is the only way back.
- should: W held while L is pressed walks on under the lock until it is let go *(read)*: `turn()` clears `input`, `steer()` refills it from `app.K`. Empty `K` too.
- should: in the wide pictures of the siege and the ship `.play` is made transparent, and the red lock with it *(read)*. Hang the lock outside `.play`, or keep it visible while locked.
- should: a controller can unlock (Menu) but has no way to lock *(read)*. Give it one and show it.
- should: with a panel open and the game not paused, L still locks behind the panel *(read)*. Test `hud.what` first.

## Fading: 7, REJECT

**Works.** All of it goes; what is left is the picture. Slowly out and quickly back is right. The waking touch presses no button that was not to be seen, and its late click is caught as well. Questions stay.

- **must: the thumb that wants to take over is swallowed** *(read)*. Faded, the first touch goes to `veil.meets` and returns before `hands.down`. Somebody who sees the hero in trouble and puts the thumb on the walking stick and pushes gets the interface, and no step, until the thumb is lifted and set down again. House rule 7: the player may take over at any moment. Fix: the touch wakes; if it then moves more than 12 px or stays 150 ms on the place of a stick, hand that same pointer to the stick. A short tap goes on doing nothing. The same for two fingers: a pinch that wakes should also zoom, and now does not, because the first finger never enters `F`.
- should: a key does wake and act at once (P, unseen, switches Auto off). For a desk that is defensible, but the comment in `veil.js` and the words in the settings say otherwise. Choose one and say it.
- should: with life gone from sight nothing tells a watcher that the hero is dying. Let the life orb alone come back under 30 per cent, unless locked.
- should: the rail of experience is still a dark strip 6 px high on the lower edge, plainest at 390x844, where it is empty. The owner asked for no black at the bottom. Make the empty part clear and keep only the thin gold line and the fill.

## Settings: 6, REJECT

**Works.** One row for the time, one box for each piece, targets of 44 px, a tick besides the colour, "Never" in the same row. The section is easy to understand once found.

- **must: on a phone with a notch, on its side, the rail of tabs covers the left of the panel.** In `land2_4_settings_844x390` "Choose another hero" and the whole left column are cut. Cause: `css/ways.css` sets `left: calc(70px + var(--sl))` and `--sl: 0px` in the same rule, so the 47 px are lost. Older than this work (the file is unchanged), but it spoils this page. Upright, the same pattern with `--sb` should lose the 34 px at the foot: look there too. Fix: keep the outer distance under a second name, and zero `--sl` and `--sb` on the children.
- **must: the words.** They are clumsy or say nothing:

| Now | Better |
|---|---|
| Interface fades after: 3 s, 5 s, 10 s, Never | Fade the interface: After 3 s, 5 s, 10 s, Never |
| Nobody has touched the screen for so long: it goes. Any touch brings it back. | Fades when you have not touched the screen for 5 seconds. Any touch brings it back. |
| Finds and calls | Loot and messages |
| Names, numbers | Item names and damage |
| Guardian's life | Guardian's life bar |
| shuts out stray touches ... The red lock brings it all back. | Tap the small lock on Auto to fade all of this at once and ignore stray touches. You can still catch critters, break things and answer timed prompts. Tap the red lock to return. |

- should: "Never" touches the iron on both sides of its button. Give that button more room.
- should: "What fades" also decides what the lock hides, and with "Never" chosen only that. Say so in the heading: "What fades, and what the lock hides".
- should: "Skills and flask" also takes the great stroke, Madness and the sticks: "Skills, flask and sticks".
- should: the outlines call them "Vermin", this section and the book "critters". One word everywhere: Critters.
- should: a small "As it was" that puts all eleven back.

## Tapping and outline: 7, REJECT

**Works.** 42 px round a breakable thing and at least 62 px round the middle of a critter are significantly larger than before (14 px from the edge or 34 from the middle, and 36), and sweeps use a narrower reach so that they can tell things apart. The gold line says at a glance what breaks: sacks, cart, jars, barrel, bone heaps. It is thin enough not to shout, and stays when the interface is gone.

- **must: a critter steals the tap from an enemy** *(read)*. `vigil.tap` asks the critters before `poke` looks for a foe, and `vermin.tap` never checks for one: an enemy tapped with a rat 60 px away is not attacked. `wreck.tap` has that check. Fix: if a living foe lies nearer the finger than the critter, and within 40 px, the tap is the foe's. With the lock shut the critter may keep it: nobody can be attacked then.
- should: things answer up to 24 m away, but the line stops at 15 m, and at 14 pieces on "Fast" and 24 on "Fine". In a full room some things that break have no line, which teaches the wrong lesson. Fill the quota with what is in the picture, and do not let a finger break at a distance what has no line.
- should: the powder kegs of the train break under a finger but are left out of the lines (`rims.js`, `p.keg`) *(read)*. They matter most.
- should: critters wear candlelight (#ffe08f) and breakables gold (#ffc82e). On a phone that is one colour. Give critters another, such as ice or turquoise.
- should: the line is stepped and one pixel thin in the pictures. Look at it on "Full"; if it is so there too, soften it.
- should: with walking by a tap, 42 px round every jar leaves little floor to tap in a crowded room (`land2_2_faded`). With Auto off and "With a tap" chosen, about 28 px from the edge would do, still twice the old 14. But the owner asked for larger areas in every mode: ask before changing it.

## For the next round

Show: faded at 390x844 and 1280x720; settings at 390x844 and 1280x720; a foe beside a critter; a conversation while locked; the lock with its feeling area drawn in.
