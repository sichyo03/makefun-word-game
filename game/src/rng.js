// Seeded randomness: the same seed always deals the same start
// word and the same three ember letters, so a daily code (the UTC
// date) gives every player the same forge that day, and the
// screenshot scenes are identical on every load.

// mulberry32: small, fast, good enough for dealing words.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// FNV-1a over a string: turns "EC-20261206" into a stable seed.
export function seedFromString(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

// Today's daily code in UTC, e.g. EC-20261206. The date is the
// seed, so the code a player shares is the forge they played.
export function dailyCode(date = new Date()) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `EC-${y}${m}${d}`;
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length) % list.length];
}

// Three distinct ember letters for a seed, drawn from the letters
// worth chasing: mid and high value, never vowels alone.
const EMBER_POOL = 'bcdfghjklmpqrstvwxz';

export function emberLetters(rng) {
  const pool = EMBER_POOL.split('');
  const out = [];
  while (out.length < 3 && pool.length > 0) {
    const i = Math.floor(rng() * pool.length) % pool.length;
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}
