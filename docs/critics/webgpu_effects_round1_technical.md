# WebGPU screen effects, round 1: the Technical Art Lead

Judged on stills only: `b_old/b_new` (844x390, mid) and `c_old/c_new` (1280x720, high), side by side, on enlarged crops and as a difference picture. Brightness is the mean of the 8-bit luma of the finished picture. Numbers under "fix" are starting points read out of the shader, not tried in the game.

### ao (where things meet): 7.5 REJECT
Works: feet, steps and the foot of the great window sit on the ground; no halo, dark fringe, block or dither pattern found at any silhouette I enlarged; hero (b 58.6 to 59.8, c 96.0 to 93.9) and foes (c 57.1 to 54.9) stay as readable as before.
1. [must] b, the stair at the upper left: whole flights sink, not only the creases. Mean 80 to 65; in its darkest corner (x 0-110, y 20-80) 50 to 35, and the share of pixels under 16 goes from 11% to 32%: the faces of the steps are nearly black there. → `deepOf`: strength 3.1 to 2.3 and a floor, `ao = max(.45, 1. - s * ...)`. Aim: that corner at 42 or more, under 20% of it below 16.
2. [should] b, the whole picture: under 8 goes from 8.7% to 12.0%, on a phone in daylight that is lost. → in `grade`, let the darkness go easier on what is already dark: `mix(mix(1., q.a, .6), q.a, ss(.02, .12, max(m1.r, max(m1.g, m1.b))))` in place of `q.a`.

### mirror (pools of blood): 5 REJECT
Works: it stays inside the blood, takes the colour of what stands behind (orange below the window), and does not spill onto hero or foes.
1. [must] c, pool at x 405-475, y 315-355, and the one before the window at x 790-835, y 395-455: a flat, pale film lies over the blood. Luma 43 to 55 and 72 to 82; the near-black depth in the middle turns to even brick red. It reads as thinner, drier blood, so it is LESS gory. → the light is only added, with .62 even when looked at steeply. Use `.22 + .78 * pow(1. - r.y, 3.)`, tint `vec3f(1., .42, .36)`, and take away dim light before adding: `m = max(vec3f(0.), m - .10) * 1.25`. The middle of a pool may not get more than 5% brighter except where a flame or a lit edge is mirrored.
2. [must] b, below the wattle fence (x 500-535, y 240-270, luma 28 to 37) and beside the sheep (x 605-645, y 265-290, 70 to 92); c, left of the fallen chapel (x 470-510, y 75-135, 68 to 86): grey-lilac smears without a shape. They read as mist or steam, not as a mirror. → the ray takes the colour at the first step that is behind something, up to a whole step too far (about .9 m at the far end with 10 steps). After the hit halve the way between `last` and `far` four times and read `tMain` there; ripple .07 to .03.
3. [should] everywhere: what is mirrored has no bright, sharp part, and that is what says "wet". → let sources over 1 through at full strength (`m /= 1. + max(0., mx - 2.) * .3`), so that candles and the window draw streaks; everything dim stays nearly unseen.

### haze (hot air over flames): 8 APPROVE, for the stills only
Works: no torn edge, no double contour, no bent hero, candles keep their shape.
1. [should] both pictures: I cannot find it without the difference picture. By the shader it moves the picture by some 2 pixels at most at 1280x720 and about 1 at 844x390. → raise `vec2f(.075, .045)` to `vec2f(.12, .07)` for flames with `now` over 20, or leave it out at `mid` and save the loop.
2. [should] from reading the code, not seen: strength jumps from 0 to about .43 when a flickering lamp passes 5, and the pattern hangs on the lamp's place in the list (`f32(i) * .37`), so it jumps when the nearest six change. → fade with `smoothstep(5, 12, now)` and take the phase from the lamp's own place in the world.

### lamps_before_after.png: not marked
The halves carry no label, so I cannot say which is the new one. The LEFT half is the better picture: the railing on the train throws a fan of bars over the planks and the corner behind the bench is dark; on the right the floor is evenly lit and the bench floats. In the meadow and at the shrine the two differ little. No blocks or bands in the mist in either. Please label the halves.

## Not judged
Flicker, crawling of the 4x4 pattern while the camera moves, mirrors popping at the edge of the picture, whether hot air shimmers or trembles, cost on a phone, portrait 390x844. No danger mark on the floor lay under any of the three effects in these pictures. Wanted for round 2: a pool with a candle and one with a foe right behind it, a danger mark on a stair, and eight pictures in a row of a walk.
