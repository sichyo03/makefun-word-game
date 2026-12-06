# Emberchain — design notes

Emberchain is a small, complete, original word game built for
make.fun's "Build a Word Game People Want to Play" bounty. It runs
in desktop Chrome from plain static files: no install, no network,
no library. A person plays it from start to finish with the
keyboard alone.

## The twist

Most word games ask you to find words in a grid or guess a hidden
word. Emberchain asks you to *forge a chain*: each turn you change
exactly one letter of the word on the anvil — swap a letter, add
one, or take one away — to make a new real word. Every forged word
is one link. Forge 8 links to win.

The forge is the clock. Heat cools every second; only a forged word
stokes it back up. Rare letters (J Q X Z K) stoke the forge hotter
and score more, so the brave play is also the hot play. Three ember
letters a day double any word that newly uses them. An unbroken
streak raises your multiplier; a wrong word costs heat and breaks
the streak, and the forge always tells you why it refused.

## Rules, exactly as the title screen prints them

- Change exactly ONE letter of the word on the anvil — swap a
  letter, add one, or take one away — to forge a new real word.
- Every forged word is one link. Forge 8 links to win.
- The forge cools every second. Forged words stoke the heat;
  rare letters (J Q X Z K) stoke it hotter and score more.
- Three ember letters a day double a word that newly uses them.
- An unbroken streak raises your multiplier. A wrong word
  costs heat and breaks the streak — read the forge's reply.
- Type a word, ENTER forges. TAB hints (−8 heat), ESC restarts.

Worked example on the title screen: cold → cord → card → ward →
warm — five real links, each one letter from the last.

## Numbers (game/src/config.js)

- Chain target: 8 links.
- Heat: starts 62, max 100, cools 1.05/second.
- A forged word returns 7 heat plus the changed letter's value.
- A rejected attempt costs 4 heat and breaks the streak.
- A hint costs 8 heat and always names a word the forge accepts,
  preferring one that keeps the chain finishable when one exists.
- Letter values are Scrabble-style: common letters 1, rare up to 10.
- Streak multiplier: +10% per unbroken link, capped at +100%.
- Ember letters: three a day, drawn from mid/high-value letters;
  a word that newly uses one scores double.

## Daily forge

The start word and the three ember letters are dealt from a seeded
stream (mulberry32). The seed is the UTC date as a code, e.g.
EC-20261206, so every player that day gets the same forge, and the
code you share is the forge you played. Start words are dealt from
a curated pool with deep one-letter neighbourhoods, so an 8-link
chain is always forgeable.

## Word list (game/src/words.js)

1778 common English words of three to seven letters, stored as
space-separated strings. The same list gates forging and powers
the hint bellows, so a hint is always a word the forge will accept.
One-edit-apart is checked exactly: same length with one differing
letter, or one letter added/removed.

## Screens

- Title: name, tagline, how-to-play panel, worked example, today's
  forge code and ember letters, SPACE to start.
- Play: links forged, score, streak multiplier, ember letters, the
  heat bar, the word on the anvil in large type, the input box,
  the forge's reply (green forged / red refused with the reason /
  gold hint), the chain so far, and the controls line.
- End: win or cold forge, final score, links and best streak, the
  full chain, the forge code, R to play again.

## Screenshot scenes (game/src/shots.js)

Deterministic scenes under ?shot=title|play|feedback|end with
seed 7 stage the game exactly as played: the how-to-play title,
a round in progress mid-chain with a word typed, the forge's
refusal feedback, and the completed chain. The screenshots in
the hand-in are real headless-Chrome renders of these scenes.

## Accessibility

The canvas carries an aria-label describing the game and its
rules, and a polite live region announces every forge reply, so a
screen reader player hears the same feedback a sighted player
reads. All text is drawn large and high-contrast.

## Files

- game/index.html — page shell, canvas, live region.
- game/src/config.js — every balance number and the printed rules.
- game/src/words.js — the word list and one-edit checks.
- game/src/rng.js — seeded dealing: start word, ember letters.
- game/src/main.js — game state, input, forge logic, rendering.
- game/src/shots.js — deterministic screenshot scenes.
- main.ts — assembles the dossier (game/, screenshots/, dossier.json).
- serve.ts — local static server for play.
- shots.json — the declared screenshot set.
- vendor/makefun-game.ts — the kit's dossier library.

## Verification

- node --check on every module (config, words, rng, main, shots).
- Headless-Chrome renders of all four shot scenes, no console errors.
- Chain reachability checked by BFS over the word list: every
  dealt start word admits an 8-link chain.
- Dossier built twice, byte-identical.
