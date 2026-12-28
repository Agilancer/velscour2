# For whoever writes a book of quests

You write one file, `src/data/quests/<book>.js`, and nothing else. No engine, no other book, no git. (Other people are at work in the same folder.)

## Read first, in this order, all of it

1. `docs/STORY.md`: what is true, who knows it, when the player may. **Your land's chapter in section 5 and its letter in section 7 are what your land is about.** Nothing is told earlier than there. The long line itself (`long.js`: the chapters, the letters read aloud, Averil's three meetings) is written by somebody else: you may stand next to it, never tell it.
2. `docs/QUESTS.md`: the format, and what a quest is here. Binding.
3. `docs/style/words.md`: how a line sounds.
4. `docs/research/quest_writing.md`, sections 8 and 9; and `docs/research/quests_d4.md` and `quests_poe2.md`, the sections "What to take, what to refuse".
5. Your land: its card `docs/briefs/<land>_cards.md` (the Vale has none: `docs/BESTIARY.md`, `docs/SYSTEMS.md`, `src/data/hollow.js`), its areas in `src/data/world.js` (name, `about`, `boss`, `foes`), its foes in `src/data/foes.js` as far as they are built. **The card is right about the place, the people and the town's rule.** Use its people by name.

## What the owner wants

*Tons and tons of quests. Spectacular stories. Characters one wants to meet again. Ten out of ten, award winning. An epic beyond epics.* And never: *sent nine miles to kill a guy and run back.*

## How to work

1. Write down for yourself twenty-five wants of twenty-five people of your land. Throw away every one that you have read before, and every one whose end you can guess from its beginning. Keep the number you were asked for.
2. For each: who pays? That is what this whole world is about. Do not say so.
3. Write the end first. Then the turn. The offer last.
4. Then read every line aloud, take away a third of the words, and read it again. Cover the names: is it clear who speaks?
5. Lay all your quests side by side. No two with the same shape (giver, turn, choice, last line), no two opening the same way, no two funny in the same way. Of five endings: two bittersweet, one terrible, one good, one funny or strange.
6. `node tools/tests/quests.mjs <book> all=1` until it has nothing to say; think about every "hm".

## What a land needs

- **Its town**: the number you were given. At least one person who comes back three times, changed each time. The town's rule in at least two quests, seen from two sides, never explained.
- **Halts** at the gates of the other areas: one to three people round a fire, most of them with something that can be done **in that very area or on the way to the next**. Spread them; places that are already playable first (`node -e "import('./src/data/places.js').then((m) => console.log(Object.keys(m.PLACES).join(' ')))"`), since those are what people play today.
- **One in five starts with a thing**, not a person.
- **At least two chains** of two or three quests that know each other; one that begins in your land and is remembered in another (say so in a comment for the next writer; use `flag`).
- **Between two and four choices** that hurt. The usual answer is the one a decent tired person would give. Two readers must disagree about the right one.
- **At most one in four has to do with a letter to Velscour**, and then as a consequence one stumbles over.
- Every kind of step at least once over the book; none more than a third of the quests. `listen`, `stay`, `follow`, `order`, `carry` and `lead` are what makes a book a pleasure to watch; `kill` and `take` belong at most in one quest out of six, and never alone.
- **Models**: only names that exist (`ls assets/models`): `t_*`, `h_*`, `p_*`, `v_*`, `l_*` for things; people get a `look` (one line a sculptor can work from: age, build, clothes, one odd thing) and a `model` that stands in for now (`npc_*`, `folk_*`). In a town that is not built yet its people are written into your `PEOPLE` (with `is` if they keep a trade).
- `foe` and `of` only from `FOES`. For lands whose own foes are not built yet: leave `of` out (it takes whoever lives there), and for a `slay` choose the nearest body among those that exist.
- The thing one is given: a name one wants to say aloud, and two lines somebody will want to copy out.

## The standard

These two are finished. Yours are at least as good; most should be better.

```js
  // On a dead man by the road is a shopping list, and nobody has crossed off a thing. One buys what is on it.  Leaves: a lump in the throat, and a smile over it.  A love story, forty years late.
  // True: he was sent for it forty years ago, and she is still in.  Believed: the list is fresh, somebody is ill, one must hurry.
  { id: 'v_list', name: 'What Was on the List', by: { thing: 'l_scroll', where: 'side', line: 'A shopping list, in the hand of somebody who is mostly bones.' }, at: 'gallows_road',
    offer: ['Bread. Nails. Something for her cough.', 'And underneath, in another hand: do not dawdle.', 'He has not got any of it.'],
    yes: 'Get what is on the list.', no: 'Leave him his list.',
    steps: [
      { do: 'find', what: 't_offering_box', where: 'way', as: 'open', n: 2, label: 'Bread and nails: {n} of {of}', lines: ['Bread. Somebody left it for a saint, who has not touched it.', 'Eleven nails. One needs a coffin less than one thinks.'] },
      { do: 'take', what: 'willow bark', n: 1, of: ['root_crawler', 'graft_man'], at: ['weeping_orchard', 'gallows_road'], label: 'Something for a cough' },
      { do: 'meet', who: 'ede_larch', at: 'herrington_hollow', label: 'Find out who had the cough', lines: ['No, I am quite well. Who told you I had a cough?', ['hero', 'It is on the list.'], 'That is my writing.', 'I was twenty-three. It was a bad cough.'] } ],
    end: ['Bread. And nails. He even remembered the nails.', 'He always did dawdle.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Do Not Dawdle', slot: 'ring', text: 'It was in his waistcoat pocket, in paper from a good shop. He had stopped on the way to buy it.' } },
    hour: 'Evenings. I am used to sitting up for somebody.', who: 'ede_larch', book: 'Ede Larch has stopped laying two places. She has not put the second plate away.' },

  // A woman wants the bed beside her husband's, and beds are for the sick.  Leaves: one smiles, and then one looks for something to do with one's hands.  A love story in a plague ward.
  // True: she has been ill for a year and has told nobody, because then they would put her on the women's side.  Believed: she is a healthy nuisance.
  { id: 'f_bed', name: 'The Bed by the Window', by: 'dorcas_pell', at: 'plague_sewers',
    offer: ['Mind his feet. He feels the cold.', 'Eleven years he has been dying. He was never quick.', 'I want the next bed. They say it is for the sick.', 'There is something in it. It is not even lying down properly.'],
    yes: 'I will ask it to get up.', no: 'Another time.',
    steps: [
      { do: 'slay', foe: 'shroud_warden', name: 'The Patient in Seven', rise: 'I was told complete rest.', fall: 'Nurse.', trait: 'hides', where: 'side', label: 'Clear the bed by the window', then: [['it', 'Under the pillow is a ward card. Dorcas Lusby. Fourteen months old.'], ['hero', 'She never handed it in.']] },
      { do: 'choose', title: 'It says what she has', lines: [['it', 'On the back: women lie on the far side, behind the wall.']], opts: [
        { name: 'Put it back', line: 'She gets the bed. Nobody will treat her.', usual: true, say: ['It is a good bed. One can hear him complain.'], book: 'There are two in the window now. Neither is getting any better.' },
        { name: 'Hand it in', line: 'She will be looked after, behind the wall.', say: ['So you can read.', 'They say the wall is very nice.'], book: 'Dorcas knocks on the wall every evening, twice. He knocks once. He was never quick.', hour: 'Any time. They have taken my knitting.' } ] } ],
    end: ['Tell him to pull up the blanket. He will not hear it from me.'],
    pay: { gold: 1, xp: 1, thing: { name: 'Left Sock, Unfinished', slot: 'boots', text: 'She has been on the heel for eleven years. While it is not done, he cannot very well go.' } },
    hour: 'Nights. One of us is always awake.', after: ['He asked who you were. I said the weather.'], book: 'There are two in the window now. Neither is getting any better.' },
```

## Report back (in at most twelve lines)

How many quests, chains, choices; the three best and the weakest, by name and why; which `flag`s others may use; which new things a builder must make (people, objects) because no model comes near; what you could not check.
