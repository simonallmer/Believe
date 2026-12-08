# Believe V2 — redesign notes

The new app replaces the old one at the root of this folder. The old version (Classic, Hide the Lie, Objects) is kept in `Believe Legacy V1/`.

## The round, before and after

**Before:** 9 screens per round: Round start → Draw cards → Your cards → Truth or lie (secret) → 1:00 prep timer → 3:00 story timer → Question time → Pass-the-device voting, one player after another → Results.

**After:** 1 table and 1 sheet.

| | What happens | Taps |
|---|---|---|
| Draw | Tap the 3D deck. The card lands face down. Tap again for a 2nd or 3rd card. | 1–3 |
| Turn | Tap a card to turn it over; the first turn ends the drawing. Turn the others as the story goes. | 1–3 |
| Tell | The phone lies on the table showing the cards. No timer. Tap a card to read it large. | — |
| Vote | Everyone shows thumbs up or down **at the table**, at once. Tap the names of the doubters. | 1 + doubters |
| Reveal | The storyteller says it aloud. Tap **True** or **A lie**. | 1 |
| Next | The cards fly to the storyteller's pile, or they're discarded. Tap **Next: Ben**. | 1 |

You no longer pass the phone around, enter a secret choice beforehand, run a prep timer, or step through one screen per phase.

## Other changes

- **Players:** there is always one empty seat under the list, up to 8 players. Typing in it adds a player, and clearing a name removes it. Names are remembered between games.
- **Cards to win:** 10 by default. You can set it from 3 to 25 on the start screen.
- **Draw face down, turn one by one:** cards always arrive face down. Tap a card to turn it over for the whole table; turning the first card over ends the drawing, and the deck dims. Turn the rest over before or while telling, so the phone can lie on the table. Anything still face down stays down through the vote and turns over for everyone at the reveal, just before the cards go to a pile or the discard. There is no face-up option.
- **Credits:** "Game Design: Simon Allmer" and the © line. The illustration credit and the BelieveGame.com link are gone.
- **5 languages:** EN · FR · DE · IT · ES, taken from the V2 translation table (`Physical Reference V2/Believe Translations/build_translations.py`). The app picks the browser's language first, and you can switch at any time, including mid-game.
- **Cards:** they look like the printed deck: category, name, context line (age, population, duration), examples and the `n/5 Category · © 2026 Simon Allmer` tag. The Phantom is the pale negative card.
- **Saved game:** reloading the page offers "Continue the game". The menu has **Undo last round** in case someone taps the wrong button.
- **Branding:** the SA logo sits top left as in Seven Wonders. The BELIEVE wordmark is in GT Sectra Black, and the Art Deco card back is used everywhere. In game, tapping the BELIEVE logo at the top goes back to the main menu; the game stays saved behind "Continue the game".
- **Tagline:** *Never lie. Unless you can pull it off.* (FR · DE · IT · ES translations are in `src/i18n.js`.)

## Rules as implemented

1. The storyteller draws **1 to 3 cards** face down, one at a time. Turning a card over ends the drawing; the cards are turned over one by one, before or while telling.
2. They tell one story containing every card except the Phantom, either true or invented.
3. Everyone else votes at once with thumbs up (believe) or thumbs down (doubt).
4. If **at least half** the listeners were fooled, the storyteller **keeps the cards**. Otherwise the cards are discarded.
5. Play passes left. **The first player to 10 cards wins.**

- **Phantom** = a free card: it adds nothing to the story, but it counts as a point when the storyteller keeps the cards. *(Confirmed.)*

Assumptions still open:

- **Fooled** = guessed wrong. Exactly half counts in the storyteller's favour.
- **2 players** are allowed, with one listener who has to be fooled.
- The discard pile is reshuffled into the deck when the deck runs out.

## Rule refinements to consider (not built)

1. **Give the listeners a stake.** At the moment only the storyteller can score, so voting costs nothing. Suggestion: *when a storyteller is seen through, they hand one of their cards to a listener who doubted correctly (their choice).* Everyone then plays the whole round, a bad bluff feeds someone else, and drawing 3 becomes riskier.
2. **Commit to truth or lie without the phone.** A small two-sided token (BELIEVE / LIE) laid face down before telling stops anyone deciding after the vote. This could be a 101st card. The app trusts the table, like the box does.
3. **One question.** The old app had a group question after the story. It works well as an optional house rule ("before voting, the table may ask one question"). It costs no screen.
4. **Pacing.** I'd leave timers out. If a group needs one, a 3-minute sand timer in the box fits the noir style better than a countdown on a phone.
5. **Drawing at a glance.** Because cards come one at a time, a natural tactic is to draw until a real memory clicks. That's good, and it's why the deck is the main element of the screen.

## Card art: `Believe Card Art/`

The deleted base graphics are rebuilt as vectors from the print sheet (`Believe Cards - Print Sheet (8up, Black).pdf`). Pattern scale and tone were matched card by card against the print.

- `backgrounds/01-charakter.svg … 21-phantom.svg`: full card, 63 × 88 mm, with the dark frame and edge shading as printed.
- `tiles/<kategorie>.svg`: one seamless repeat of each pattern, for anything else (box, web, merch).
- `card-back.svg`: the new Art Deco back. It has a stepped frame, sunburst, fans, an octagon medallion with the BELIEVE wordmark (BE/VE silver, LIE red) and SIMON ALLMER in Azonix.
- `believe-logo.svg`: the wordmark on its own.
- `generate_card_art.py`: regenerates all of the above, plus the copies the app uses in `assets/`. Each pattern is a few lines near the top of the file, so it's easy to adjust.

These are close reconstructions, not traced originals. The ones that differ most from the print are Siedlung (the print also has small stars between the large ones), Präsenz and Zahl. Fine detail can be adjusted in the script.

**Licence check:** the wordmark is outlined from `GT-Sectra-Black-Trial.woff2`, the same font as the box. Trial fonts usually aren't licensed for commercial release, so get the GT Sectra licence before shipping. Azonix is used only as outlines in the card back.

## Files

- `index.html`, `css/style.css`, `src/main.js`: the app. It works from `file://` or any static server.
- `src/cards.js`: generated by `tools/build_cards_js.py` from the V2 translation table. Rerun the script after editing translations.
- `src/i18n.js`: the interface text in 5 languages.
- `src/patterns.js`, `assets/patterns/`, `assets/card-back.svg`, `assets/believe-logo.svg`: generated by `Believe Card Art/generate_card_art.py`.
- `assets/SALogo.png`: the same SA logo as Seven Wonders.
- `src/edition.js`, `make-demo.sh`: the demo edition (see below).
- `Believe Computer Stories.md`: the computer's story library. `tools/build_stories_js.py` turns it into `src/stories.js`. Rerun the script after editing the library.

## Free Play (the demo edition)

Built the same way as Seven Wonders: `src/edition.js` holds `const DEMO = false;`, and `./make-demo.sh` copies the app (`index.html`, `css`, `src`, `assets`) into `Believe Demo/`, sets `DEMO = true` there and writes its README. `Believe Demo/` is its own git checkout (Believe-Demo) and is ignored by this repo. Run the script after every change to the game, then commit and push both.

Players see it as **Free Play**, the cheaper way into Arcade (like GarageBand to Logic). Inside the code it is still the `DEMO` edition, and the folder and repo keep their names (`Believe Demo/`, Believe-Demo) so links and deploys don't break. It has the full deck and all five languages, with no time limit (the old 10-minute timer is gone). Its limits:

- **Up to 4 players.** Once four names are in, the empty seat turns into a locked *Players 5–8 with Arcade* row.
- **One sign pointing to Arcade.** The locked seat, the FREE PLAY badge under the tagline and *Upgrade to Arcade* in the menu all open the same sheet: up to 8 players, and Believe Objects, a different game with new cards, only on Arcade. It links to Subscribe and About Arcade.

## The computer

Every seat is a player by default. The small screen icon next to a name turns that seat into the computer, and tapping it again turns it back, with the typed name still there. There is one computer at a time: turning another seat into the computer moves it there. It counts as a player, so in Free Play it takes one of the four seats.

- **Its stories.** It has no life of its own, so it tells cases from `Believe Computer Stories.md`. There are 2 true and 2 made-up stories for each of the 95 cards (380), plus 179 hand-picked pairs with 1 true and 1 made-up story each (358), so 738 in all. True ones name a Wikipedia article, all 369 titles were checked against Wikipedia, and no article is used twice. Made-up ones use invented people and are invented from start to finish, never a true story with one detail changed.
- **Its turn.** It draws one card face down and leaves it down, since nobody hands the phone to the computer. A Phantom is its free point: it draws again. Its cards turn over for everyone at the reveal. It picks true or made up at random, and doesn't repeat a story until it has told every story for that card (kept in `believe.v2.heard`). The story appears line by line, each line timed by its length; tap the story to hurry it. Then *Vote*, then *Reveal*. For a true story, the result links to the article.
- **Listening.** When a player tells, the computer votes too. With one other listener, a coin flip would decide half the rounds (half the votes keeps the cards), so it goes with that player's vote. With two or more other listeners it guesses at random and its vote is locked. Guessing right earns nothing at a table with several players; that only happens alone against the computer. The rules sheet has a *Computer* rule that says all this.
- **One player against the computer.** With only one human, only the computer tells. If you aren't fooled, you win the cards; if you are, the computer keeps them.
- **Languages.** The interface is in all five languages. The stories are in English for now, and a note under the story says so.
- **Two cards.** The pairs sit under `# Two cards` in the library, with headings like `## 5 + 11 · Pet + Travel Item`. They were chosen story first: a real case that fits both cards, not every possible pair. Every card has 2 to 7 partners. When the computer draws a card that has pair stories, it draws one of the partners half the time (if that card is still in the deck) and tells the pair's story, so about every other computer turn uses two cards.

## Not done yet

- **Three-card stories.** Next step: about 50 true and 50 made-up stories for hand-picked trios of cards that fit together, so the computer sometimes draws three. `choosePair` and `botDraw` only know pairs so far and need to learn a third card.
- **Telling to the computer when you play alone.** Not built. It could work as practice, but the computer can only guess, so the points would be luck.

- **Believe Objects:** listed in the Arcade sheet as an Arcade-only game; the game and its cards are still to be made.
- **The illustrated cards** (The Man / The Woman) from the print sheet aren't used. They could be added to the start screen.
