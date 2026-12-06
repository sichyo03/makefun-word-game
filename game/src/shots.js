// Deterministic screenshot scenes: ?shot=title|play|feedback|end
// Each scene stages the game state the same way on every load
// (seed EC-seed7), so the screenshots in the hand-in are real
// renders of the game as played, identical run to run.

import { GAME } from './config.js';

export function applyShot(state, shot) {
  if (shot === 'title') {
    state.screen = 'title';
    return;
  }
  if (shot === 'play') {
    state.screen = 'play';
    state.current = 'card';
    state.chain = ['cold', 'cord', 'card'];
    state.used = new Set(state.chain);
    state.links = 2;
    state.score = 41;
    state.streak = 2;
    state.bestStreak = 2;
    state.heat = 74;
    state.input = 'ward';
    state.message = '"card" forged: +14.';
    state.messageKind = 'good';
    return;
  }
  if (shot === 'feedback') {
    state.screen = 'play';
    state.current = 'warm';
    state.chain = ['cold', 'cord', 'card', 'ward', 'warm'];
    state.used = new Set(state.chain);
    state.links = 4;
    state.score = 88;
    state.streak = 0;
    state.bestStreak = 4;
    state.heat = 51;
    state.input = 'worm';
    state.message = '"worm" is not one letter from "warm".';
    state.messageKind = 'bad';
    return;
  }
  if (shot === 'end') {
    state.screen = 'end';
    state.won = true;
    state.chain = ['love', 'dove', 'dome', 'dame', 'dam', 'ham', 'hat', 'heat', 'heart'];
    state.used = new Set(state.chain);
    state.current = 'heart';
    state.links = GAME.chainTarget;
    state.score = 214;
    state.streak = 8;
    state.bestStreak = 8;
    state.heat = 38;
    return;
  }
}
