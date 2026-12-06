// Emberchain — forge a chain of words, one letter at a time.
// Every number the game balances on lives here so the rules the
// player reads on the title screen are the rules the code runs.

export const GAME = {
  title: 'Emberchain',
  tagline: 'Forge a chain of words — one letter at a time.',
  // Forge this many links (valid one-letter changes) to win.
  chainTarget: 8,
  // Heat is the forge's clock: it cools every second and only a
  // forged word stokes it back up. At zero the forge is cold.
  heatStart: 62,
  heatMax: 100,
  heatDecayPerSec: 1.05,
  heatPerWord: 7, // base heat a forged word returns
  heatInvalid: 4, // heat lost on a rejected attempt
  heatHint: 8, // heat a hint costs
  // Score: letter values of the forged word, streak multiplier,
  // and ember letters (three a day) double a word that newly uses them.
  streakStep: 0.1, // +10% per unbroken streak link, capped below
  streakCap: 10,
  emberMultiplier: 2,
  minWordLen: 3,
  maxWordLen: 7,
  dailyPrefix: 'EC',
};

// Scrabble-style letter values: common letters are cheap, rare
// letters stoke the forge hotter and score more.
export const LETTER_VALUE = {
  a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8,
  k: 5, l: 1, m: 3, n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1,
  u: 1, v: 4, w: 4, x: 8, y: 4, z: 10,
};

export function letterValue(ch) {
  return LETTER_VALUE[ch] || 1;
}

export function wordValue(word) {
  let total = 0;
  for (const ch of word) total += letterValue(ch);
  return total;
}

// The worked example printed on the title screen: five real links,
// each one letter from the last, so a new player sees the move
// before they ever have to make it.
export const EXAMPLE_CHAIN = ['cold', 'cord', 'card', 'ward', 'warm'];

// The rules exactly as the title screen prints them.
export const HOW_TO_PLAY = [
  'Change exactly ONE letter of the word on the anvil — swap a',
  'letter, add one, or take one away — to forge a new real word.',
  'Every forged word is one link. Forge 8 links to win.',
  'The forge cools every second. Forged words stoke the heat;',
  'rare letters (J Q X Z K) stoke it hotter and score more.',
  'Three ember letters a day double a word that newly uses them.',
  'An unbroken streak raises your multiplier. A wrong word',
  'costs heat and breaks the streak — read the forge\'s reply.',
  'Type a word, ENTER forges. TAB hints (−8 heat), ESC restarts.',
];
