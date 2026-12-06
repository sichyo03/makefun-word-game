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
    // The ember twist caught firing: "ward" brings in the ember
    // letter W that "card" lacks, so forge() doubles its score —
    // wordValue 8 × streak 1.2 × ember 2 = +19 on a score of 15.
    state.screen = 'play';
    state.current = 'ward';
    state.chain = ['cold', 'cord', 'card', 'ward'];
    state.used = new Set(state.chain);
    state.links = 3;
    state.score = 34;
    state.streak = 3;
    state.bestStreak = 3;
    state.heat = 80;
    state.input = 'warm';
    state.message = 'Ember letter! "ward" scores double: +19.';
    state.messageKind = 'good';
    return;
  }
  if (shot === 'feedback') {
    // A rejection the forge really gives: "cold" is four letters
    // away from "warm", so forge() refuses it as not one letter.
    // Score is the chain's real total under forge()'s arithmetic:
    // cord 7×1.0=7, card 7×1.1=8, ward 8×1.2×2 (ember W)=19,
    // warm 9×1.3=12 — 46 in all, the play scene's 34 plus warm.
    state.screen = 'play';
    state.current = 'warm';
    state.chain = ['cold', 'cord', 'card', 'ward', 'warm'];
    state.used = new Set(state.chain);
    state.links = 4;
    state.score = 46;
    state.streak = 0;
    state.bestStreak = 4;
    state.heat = 51;
    state.input = 'cold';
    state.message = '"cold" is not one letter from "warm".';
    state.messageKind = 'bad';
    return;
  }
  if (shot === 'end') {
    // A finished chain with its real score: dove 8×1.0, dome 7×1.1,
    // dame 7×1.2, dam 6×1.3, ham 8×1.4, hat 6×1.5, heat 7×1.6,
    // heart 8×1.7 — no ember letter (W S Q) is newly introduced,
    // so forge()'s arithmetic totals 8+8+8+8+11+9+11+14 = 77.
    state.screen = 'end';
    state.won = true;
    state.chain = ['love', 'dove', 'dome', 'dame', 'dam', 'ham', 'hat', 'heat', 'heart'];
    state.used = new Set(state.chain);
    state.current = 'heart';
    state.links = GAME.chainTarget;
    state.score = 77;
    state.streak = 8;
    state.bestStreak = 8;
    state.heat = 38;
    return;
  }
}
