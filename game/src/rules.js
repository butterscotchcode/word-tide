// Word Tide — scoring rules. Pure functions: a word plus the tiles it was
// spelled from is all they need, so the same math runs in the game, the
// autopilot and any test.
import { LETTER_POINTS, RARE_LETTERS, isWord } from './words.js';
import { MAX_WORD, MIN_WORD } from './config.js';

/** Points for one letter on one tile (a gold tile doubles its letter). */
export function letterPoints(letter, kind) {
  const base = LETTER_POINTS[letter] ?? 1;
  return kind === 'gold' ? base * 2 : base;
}

/**
 * Score a valid word. tiles are the tiles spelled, in word order; streak is
 * how many valid words came right before this one. Returns the points and a
 * readable breakdown for the feedback banner.
 */
export function scoreWord(word, tiles, streak) {
  let letters = 0;
  let rare = 0;
  for (let i = 0; i < word.length; i += 1) {
    const ch = word[i];
    letters += letterPoints(ch, tiles[i]?.kind ?? 'normal');
    if (RARE_LETTERS.has(ch)) rare += 1;
  }
  const lengthBonus = (word.length - MIN_WORD) * 2;
  const rareBonus = rare * 3;
  const streakBonus = streak * 2;
  const points = letters + lengthBonus + rareBonus + streakBonus;
  const parts = [`${letters} letters`];
  if (lengthBonus > 0) parts.push(`+${lengthBonus} length`);
  if (rareBonus > 0) parts.push(`+${rareBonus} rare`);
  if (streakBonus > 0) parts.push(`+${streakBonus} streak x${streak + 1}`);
  return { points, breakdown: parts.join(', ') };
}

/** Check a submitted word before it scores. Returns ok or the reason it fails. */
export function checkSubmission(word) {
  if (word.length < MIN_WORD) return { ok: false, reason: 'too short', text: 'Too short — 3 letters minimum.' };
  if (word.length > MAX_WORD) return { ok: false, reason: 'too long', text: `Too long — ${MAX_WORD} letters maximum.` };
  if (!isWord(word)) return { ok: false, reason: 'not a word', text: `"${word}" is not in the word list.` };
  return { ok: true, reason: '', text: '' };
}

/** The streak label the HUD shows next to the score. */
export function streakLabel(streak) {
  if (streak <= 1) return '';
  if (streak === 2) return 'DOUBLE STREAK';
  if (streak === 3) return 'TRIPLE STREAK';
  return `STREAK x${streak}`;
}
