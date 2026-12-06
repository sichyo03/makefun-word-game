// Emberchain — forge a chain of words, one letter at a time.
// Canvas game: title screen with the rules, a timed forge round,
// and an end screen. Keyboard play: type a word, ENTER forges it,
// TAB asks the bellows for a hint, ESC abandons the round back to
// the title (the same daily forge re-dealt), SPACE starts, and R
// forges again from the end screen.

import { GAME, HOW_TO_PLAY, EXAMPLE_CHAIN, letterValue, wordValue } from './config.js';
import { WORDS, isWord, oneEditApart, nextWords } from './words.js';
import { makeRng, seedFromString, dailyCode, pick, emberLetters } from './rng.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const params = new URLSearchParams(location.search);
const seedText = params.get('seed') ? `EC-seed${params.get('seed')}` : dailyCode();

let W = 1280;
let H = 720;
function resize() {
  W = canvas.width = Math.min(window.innerWidth, 1920);
  H = canvas.height = Math.min(window.innerHeight, 1080);
}
window.addEventListener('resize', resize);
resize();

// Start words with deep one-letter neighbourhoods, so an
// 8-link chain is always forgeable from the dealt word.
const START_POOL = ['cold', 'heat', 'love', 'gold', 'rain', 'word', 'fire', 'hand', 'star', 'cat', 'card', 'warm', 'game', 'home', 'song', 'king', 'rock', 'fish', 'fast', 'dark', 'bone', 'stone', 'heart', 'world', 'forge', 'chain', 'spark', 'flame', 'steel', 'iron', 'coal', 'glow', 'door', 'tree', 'book', 'play', 'work'];

export function newGame(seedStr) {
  const rng = makeRng(seedFromString(seedStr));
  const start = pick(rng, START_POOL);
  return {
    screen: 'title',
    seed: seedStr,
    rng,
    embers: emberLetters(rng),
    current: start,
    chain: [start],
    used: new Set([start]),
    input: '',
    heat: GAME.heatStart,
    score: 0,
    streak: 0,
    bestStreak: 0,
    links: 0,
    message: '',
    messageKind: '',
    hint: '',
    won: false,
    lastTime: 0,
  };
}

let state = newGame(seedText);
if (params.get('shot')) applyShot(state, params.get('shot'));

function say(text) {
  if (statusEl) statusEl.textContent = text;
}

function forge(word) {
  const w = word.trim().toLowerCase();
  state.hint = '';
  if (!w) return;
  if (w.length < GAME.minWordLen || w.length > GAME.maxWordLen) {
    reject(`"${w}" is not ${GAME.minWordLen}–${GAME.maxWordLen} letters.`);
    return;
  }
  if (!/^[a-z]+$/.test(w)) {
    reject('Letters only — the forge takes no symbols.');
    return;
  }
  if (!oneEditApart(state.current, w)) {
    reject(`"${w}" is not one letter from "${state.current}".`);
    return;
  }
  if (state.used.has(w)) {
    reject(`"${w}" is already in the chain.`);
    return;
  }
  if (!isWord(w)) {
    reject(`"${w}" is not a word the forge knows.`);
    return;
  }
  const changed = changedLetter(state.current, w);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const mult = 1 + GAME.streakStep * Math.min(state.streak - 1, GAME.streakCap);
  const emberHit = state.embers.some((e) => w.includes(e) && !state.current.includes(e));
  const gained = Math.round(wordValue(w) * mult * (emberHit ? GAME.emberMultiplier : 1));
  state.score += gained;
  state.heat = Math.min(GAME.heatMax, state.heat + GAME.heatPerWord + letterValue(changed));
  state.current = w;
  state.chain.push(w);
  state.used.add(w);
  state.links += 1;
  state.message = emberHit
    ? `Ember letter! "${w}" scores double: +${gained}.`
    : `"${w}" forged: +${gained}.`;
  state.messageKind = 'good';
  state.input = '';
  say(state.message);
  if (state.links >= GAME.chainTarget) endGame(true);
}

function reject(why) {
  state.streak = 0;
  state.heat -= GAME.heatInvalid;
  state.message = why;
  state.messageKind = 'bad';
  say(why);
  if (state.heat <= 0) endGame(false);
}

function changedLetter(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] !== b[i]) return b[i] || a[i] || 'e';
  }
  return 'e';
}

// Can the chain still be finished from `word`? Depth-first search
// for the links still needed, stopping at the first full route.
// A hint that strands the chain is worse than no hint — the player
// paid heat for it — so the bellows only whisper words this check
// passes whenever one exists. The node budget only guards against
// a pathological search; running out of budget counts as passable,
// never as a trap, so an unproven word is not excluded.
function canFinish(word, used, linksDone) {
  if (linksDone >= GAME.chainTarget) return true;
  let budget = 50000;
  function search(current, seen, done) {
    if (done >= GAME.chainTarget) return true;
    if (budget-- <= 0) return true;
    for (const next of nextWords(current, seen)) {
      seen.add(next);
      if (search(next, seen, done + 1)) return true;
      seen.delete(next);
    }
    return false;
  }
  return search(word, used, linksDone);
}

function askHint() {
  const options = nextWords(state.current, state.used);
  if (options.length === 0) {
    state.message = 'The bellows find no move — dead end. Press ESC to restart.';
    state.messageKind = 'bad';
    say(state.message);
    return;
  }
  // Prefer moves that keep the round winnable, then moves with any
  // onward step; whisper a stranding word only when nothing better
  // exists. The pick stays random within the best pool, so a hint
  // still guarantees survival, not quality.
  const safe = options.filter((w) => canFinish(w, new Set([...state.used, w]), state.links + 1));
  const alive = safe.length > 0 ? safe : options.filter((w) => nextWords(w, new Set([...state.used, w])).length > 0);
  const pool = alive.length > 0 ? alive : options;
  state.heat -= GAME.heatHint;
  state.hint = pool[Math.floor(state.rng() * pool.length) % pool.length];
  state.message = `The bellows whisper: try "${state.hint}" (−${GAME.heatHint} heat).`;
  state.messageKind = 'hint';
  say(state.message);
  if (state.heat <= 0) endGame(false);
}

function endGame(won) {
  state.won = won;
  state.screen = 'end';
  say(won ? `Chain complete! Score ${state.score}.` : `The forge went cold. Score ${state.score}.`);
}

window.addEventListener('keydown', (ev) => {
  if (state.screen === 'title') {
    if (ev.key === ' ' || ev.key === 'Enter') {
      state.screen = 'play';
      state.lastTime = performance.now();
      say(`Forge ${GAME.chainTarget} links from "${state.current}".`);
    }
    return;
  }
  if (state.screen === 'end') {
    if (ev.key === 'r' || ev.key === 'R' || ev.key === 'Enter') {
      state = newGame(seedText);
      state.screen = 'play';
      state.lastTime = performance.now();
    }
    return;
  }
  // ESC, not a letter: abandoning the round must never steal a
  // letter from typing (R here would eat every r-word). A dead
  // end otherwise leaves the player watching heat drain for a
  // minute with nothing to do; ESC re-deals the same daily forge.
  if (ev.key === 'Escape') {
    state = newGame(seedText);
    say('Round abandoned. Press SPACE to forge again.');
  }
  else if (ev.key === 'Enter') forge(state.input);
  else if (ev.key === 'Backspace') state.input = state.input.slice(0, -1);
  // TAB, not a letter: a letter key would steal that letter from
  // every word the player types (H once made all h-words untypeable).
  else if (ev.key === 'Tab') askHint();
  else if (/^[a-zA-Z]$/.test(ev.key) && state.input.length < GAME.maxWordLen) {
    state.input += ev.key.toLowerCase();
  }
  if (ev.key === 'Backspace' || ev.key === ' ' || ev.key === 'Tab') ev.preventDefault();
});

function frame(now) {
  const dt = state.lastTime ? Math.min((now - state.lastTime) / 1000, 0.1) : 0;
  state.lastTime = now;
  if (state.screen === 'play' && !params.get('shot')) {
    state.heat -= GAME.heatDecayPerSec * dt;
    if (state.heat <= 0) {
      state.heat = 0;
      endGame(false);
    }
  }
  draw();
  requestAnimationFrame(frame);
}

function text(str, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

// The heat number sits on the bar itself, half on the orange fill
// and half on the dark track as the forge cools, so it is stroked
// dark under cream letters and stays readable at any heat.
function drawHeatLabel(str, x, y) {
  ctx.font = "bold 17px Georgia, 'Times New Roman', serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#1a0d04';
  ctx.strokeText(str, x, y);
  ctx.fillStyle = '#ffe9c4';
  ctx.fillText(str, x, y);
}

function panel(x, y, w, h, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();
}

function drawBackground() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#171008');
  g.addColorStop(0.6, '#241207');
  g.addColorStop(1, '#120a04');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // ember glow at the forge
  const glow = ctx.createRadialGradient(W / 2, H * 0.72, 10, W / 2, H * 0.72, W * 0.45);
  glow.addColorStop(0, 'rgba(255,140,40,0.35)');
  glow.addColorStop(1, 'rgba(255,140,40,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
}

function drawTitle() {
  text('EMBERCHAIN', W / 2, H * 0.14, 72, '#ffb35c');
  text(GAME.tagline, W / 2, H * 0.14 + 58, 26, '#f5d9b0', 'center', 'normal');
  // The rules are the first thing a new player reads, so they are
  // set large: body type a player can read from across the room,
  // with the panel grown to hold the bigger lines.
  const bw = Math.min(W * 0.82, 900);
  const bx = (W - bw) / 2;
  panel(bx, H * 0.27, bw, H * 0.52, 'rgba(20,12,6,0.85)', '#a05a2c');
  text('HOW TO PLAY', W / 2, H * 0.27 + 30, 32, '#ffd9a0');
  HOW_TO_PLAY.forEach((line, i) => {
    text(line, W / 2, H * 0.27 + 68 + i * 29, 22, '#f0e2cc', 'center', 'normal');
  });
  // The example chain sits clear below the panel's bottom border:
  // at the old 0.815 its ascenders grazed the border line.
  text(`Example: ${EXAMPLE_CHAIN.join(' → ')}`, W / 2, H * 0.828, 27, '#ffb35c');
  text(`Today's forge: ${state.seed}   ·   Ember letters: ${state.embers.join(' ').toUpperCase()}`, W / 2, H * 0.872, 24, '#f5d9b0', 'center', 'normal');
  text('Press SPACE to start forging', W / 2, H * 0.93, 30, '#ffe9c4');
}

function drawPlay() {
  // HUD
  text(`Links ${state.links}/${GAME.chainTarget}`, 40, 44, 28, '#ffd9a0', 'left');
  text(`Score ${state.score}`, W - 40, 44, 28, '#ffd9a0', 'right');
  text(`Streak ×${(1 + GAME.streakStep * Math.min(Math.max(state.streak - 1, 0), GAME.streakCap)).toFixed(1)}`, W - 40, 84, 22, '#f5d9b0', 'right', 'normal');
  // The shorthand states the rule forge() runs: the double pays
  // only when the ember letter is new to the word, never for a
  // letter the anvil word already carries.
  text(`Ember letters: ${state.embers.join(' ').toUpperCase()} (new letter ×2)`, 40, 84, 22, '#f5d9b0', 'left', 'normal');
  // heat bar
  const hw = Math.min(W * 0.6, 700);
  const hx = (W - hw) / 2;
  panel(hx, 120, hw, 26, '#2a1608', '#a05a2c');
  const frac = Math.max(0, Math.min(1, state.heat / GAME.heatMax));
  const heatColor = frac > 0.45 ? '#ff9a3c' : frac > 0.22 ? '#ff6b2c' : '#ff3b2c';
  ctx.fillStyle = heatColor;
  ctx.beginPath();
  ctx.roundRect(hx + 3, 123, (hw - 6) * frac, 20, 8);
  ctx.fill();
  drawHeatLabel(`FORGE HEAT ${Math.ceil(state.heat)}`, W / 2, 133);
  // anvil word
  text('ON THE ANVIL', W / 2, H * 0.34, 22, '#c98a4b', 'center', 'normal');
  text(state.current.toUpperCase(), W / 2, H * 0.44, 96, '#ffe9c4');
  // input
  panel(W / 2 - 260, H * 0.56, 520, 64, 'rgba(20,12,6,0.9)', '#ffb35c');
  text(state.input ? state.input.toUpperCase() : 'type a word…', W / 2, H * 0.56 + 32, 40, state.input ? '#ffffff' : '#8a6a4a');
  // feedback: the forge's reply to every guess, set large enough
  // to read at a glance from across the room — and to survive
  // being shrunk into a small cell beside the other screens,
  // where the reply and the chain are the proof the game works
  if (state.message) {
    const color = state.messageKind === 'good' ? '#9fe870' : state.messageKind === 'hint' ? '#ffd9a0' : '#ff8a7a';
    text(state.message, W / 2, H * 0.705, 38, color, 'center', 'normal');
  }
  // chain
  const chainText = state.chain.slice(-9).join(' → ');
  text(chainText, W / 2, H * 0.76, 28, '#f5d9b0', 'center', 'normal');
  text('ENTER forge · TAB hint (−8 heat) · ESC restart', W / 2, H * 0.86, 21, '#c98a4b', 'center', 'normal');
  text(`Forge ${state.seed}`, W / 2, H * 0.92, 18, '#8a6a4a', 'center', 'normal');
}

function drawEnd() {
  text(state.won ? 'CHAIN FORGED!' : 'THE FORGE WENT COLD', W / 2, H * 0.2, 64, state.won ? '#9fe870' : '#ff8a7a');
  text(`Final score: ${state.score}`, W / 2, H * 0.34, 40, '#ffe9c4');
  text(`Links forged: ${state.links} of ${GAME.chainTarget}   ·   Best streak: ${state.bestStreak}`, W / 2, H * 0.42, 26, '#f5d9b0', 'center', 'normal');
  const bw = Math.min(W * 0.8, 900);
  panel((W - bw) / 2, H * 0.5, bw, H * 0.2, 'rgba(20,12,6,0.85)', '#a05a2c');
  text('YOUR CHAIN', W / 2, H * 0.5 + 30, 24, '#ffd9a0');
  // the full chain is the win's proof, set to match the play
  // screen's chain so it stays readable when shrunk small
  text(state.chain.join(' → '), W / 2, H * 0.5 + 76, 28, '#f0e2cc', 'center', 'normal');
  text(`Forge ${state.seed} · Ember letters ${state.embers.join(' ').toUpperCase()}`, W / 2, H * 0.76, 22, '#c98a4b', 'center', 'normal');
  text('Press R to forge again', W / 2, H * 0.86, 30, '#ffe9c4');
}

function draw() {
  drawBackground();
  if (state.screen === 'title') drawTitle();
  else if (state.screen === 'play') drawPlay();
  else drawEnd();
}

requestAnimationFrame(frame);
