# WORD TIDE — Rescue the letters before they drown

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/butterscotchcode/word-tide/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/butterscotchcode/word-tide/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard)

A word game where the letters are drowning. A 3×3 rack of letter tiles floats
on the water — and every tile is sinking. Spell words from the rack before the
tide takes the letters, and score as many words as you can in 90 seconds.

## How to play

- **Click tiles (or type letters)** to spell a word, then press **SUBMIT** (or
  Enter). Words are 3–8 letters from the built-in word list.
- **Tiles sink.** The blue water rises inside each tile and a countdown ticks
  down. A tile that hits zero sinks on its own and is replaced — use its
  letter first, or lose it.
- **GOLD tiles** pay double points for their letter, but drown in 8 seconds.
- **BUOY tiles** never sink — a safe anchor letter while the rest of the rack
  floods.
- **Scoring:** letter values + length bonus + rare-letter bonus (J, Q, X, Z)
  + streak bonus for consecutive valid words.
- A word that is not in the list shakes red, resets the streak, and teaches
  you nothing — pick another word.

## Run it

Serve `game/` with any static server and open `index.html`, or:

```sh
node serve.ts
# then open http://localhost:8080
```

Deterministic screenshots: `game/index.html?shot=start|play|twist|end&seed=1`
stages a fixed scene from the real rules (the autopilot plays real words).

## Files

- `game/` — the game itself: `index.html` plus `src/` (one job per file:
  `words.js` the hand-written word list, `rules.js` scoring, `state.js` the
  sinking-tile world, `render.js` the canvas painter, `input.js` mouse and
  keyboard, `shots.js` the deterministic scenes, `main.js` the loop).
- `main.ts` — the entry program: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with the vendored library.
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged.
- `screenshots/` — four real renders of the game (how-to, play, twist, end).

Built for the [make.fun](https://make.fun) bounty "Build a Word Game People
Want to Play" — $100 USDC, 10 paying places.
