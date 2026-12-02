// Word Tide — the world: one 3x3 rack of sinking letter tiles, a 90-second
// round, and the submit/clear/sink rules. Everything here is deterministic
// under the world's seeded RNG, so a fixed seed replays the same round.
import {
  BUOY_CHANCE, GOLD_CHANCE, MAX_BUOY, MAX_GOLD, RACK_COLS, RACK_ROWS,
  ROUND_SECONDS, SINK_GOLD, SINK_NORMAL_MAX, SINK_NORMAL_MIN, STEP,
} from './config.js';
import { int, range } from './random.js';
import { dealLetter, isWord } from './words.js';
import { checkSubmission, scoreWord } from './rules.js';

export const EVENT_NONE = 0;
export const EVENT_SCORE = 1;
export const EVENT_INVALID = 2;
export const EVENT_SINK = 4;
export const EVENT_OVER = 8;

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);
const SPLASH_SECONDS = 0.35;

/** A fresh world. `rng` is the seeded generator that deals every tile. */
export function createWorld(rng) {
  const world = {
    rng,
    time: 0,
    timeLeft: ROUND_SECONDS,
    score: 0,
    streak: 0,
    wordsFound: 0,
    found: [],
    current: [],
    feedback: { text: 'Spell a word, then SUBMIT — before the letters drown!', kind: 'info', until: 99 },
    over: false,
    nextTileId: 1,
    rack: [],
  };
  resetWorld(world);
  return world;
}

/** Deal a fresh rack and reset the round clock. */
export function resetWorld(world) {
  world.time = 0;
  world.timeLeft = ROUND_SECONDS;
  world.score = 0;
  world.streak = 0;
  world.wordsFound = 0;
  world.found = [];
  world.current = [];
  world.feedback = { text: 'Spell a word, then SUBMIT — before the letters drown!', kind: 'info', until: 99 };
  world.over = false;
  world.rack = [];
  for (let i = 0; i < RACK_COLS * RACK_ROWS; i += 1) world.rack.push(spawnTile(world));
  ensureVowels(world);
}

function kindCounts(world) {
  let gold = 0;
  let buoy = 0;
  for (const tile of world.rack) {
    if (tile.kind === 'gold') gold += 1;
    if (tile.kind === 'buoy') buoy += 1;
  }
  return { gold, buoy };
}

/** One new tile: a weighted letter, a kind, and a sink timer. */
export function spawnTile(world) {
  const counts = kindCounts(world);
  let kind = 'normal';
  const roll = world.rng();
  if (counts.buoy < MAX_BUOY && roll < BUOY_CHANCE) kind = 'buoy';
  else if (counts.gold < MAX_GOLD && roll < BUOY_CHANCE + GOLD_CHANCE) kind = 'gold';
  const sink = kind === 'buoy' ? Infinity : kind === 'gold' ? SINK_GOLD : range(world.rng, SINK_NORMAL_MIN, SINK_NORMAL_MAX);
  const tile = {
    id: world.nextTileId,
    letter: dealLetter(world.rng),
    kind,
    sink,
    age: 0,
    selected: false,
    gone: 0,
  };
  world.nextTileId += 1;
  return tile;
}

/** Keep at least two vowels on the rack, or the board can go unplayable. */
function ensureVowels(world) {
  let vowels = 0;
  for (const tile of world.rack) if (VOWELS.has(tile.letter)) vowels += 1;
  while (vowels < 2) {
    const consonants = world.rack.filter((t) => !VOWELS.has(t.letter) && !t.gone);
    if (consonants.length === 0) return;
    const tile = consonants[int(world.rng, 0, consonants.length - 1)];
    tile.letter = ['A', 'E', 'I', 'O', 'U'][int(world.rng, 0, 4)];
    vowels += 1;
  }
}

/** The word the player has spelled so far, from the selected tiles. */
export function currentWord(world) {
  return world.current.map((index) => world.rack[index].letter).join('');
}

/** The rack's letters, one per tile, in rack order (gone tiles read as ''). */
export function rackLetters(world) {
  return world.rack.map((tile) => (tile.gone ? '' : tile.letter));
}

/** Indexes of the tiles that are free to pick right now. */
export function freeTiles(world) {
  const out = [];
  for (let i = 0; i < world.rack.length; i += 1) {
    if (!world.rack[i].gone && !world.rack[i].selected) out.push(i);
  }
  return out;
}

function submitCurrent(world) {
  const word = currentWord(world);
  const check = checkSubmission(word);
  if (!check.ok) {
    world.feedback = { text: check.text, kind: 'bad', until: 2.2 };
    if (check.reason === 'not a word') world.streak = 0;
    return EVENT_INVALID;
  }
  const tiles = world.current.map((index) => world.rack[index]);
  const { points, breakdown } = scoreWord(word, tiles, world.streak);
  world.score += points;
  world.streak += 1;
  world.wordsFound += 1;
  world.found.unshift({ word, points });
  if (world.found.length > 8) world.found.pop();
  for (const index of world.current) {
    world.rack[index].gone = 0.0001;
    world.rack[index].selected = false;
  }
  world.current = [];
  world.feedback = { text: `${word} +${points}  (${breakdown})`, kind: 'good', until: 2.5 };
  return EVENT_SCORE;
}

/**
 * Advance the world one fixed step. `action` carries at most one player move:
 * { select: index } toggles a tile, { submit: true } submits the word,
 * { clear: true } clears the selection. Returns an event bitmask.
 */
export function stepWorld(world, action = {}) {
  let events = EVENT_NONE;
  if (world.over) return events;
  world.time += STEP;
  world.timeLeft -= STEP;
  if (world.timeLeft <= 0) {
    world.timeLeft = 0;
    world.over = true;
    world.feedback = { text: `Time! Final score ${world.score}.`, kind: 'info', until: 99 };
    return events | EVENT_OVER;
  }
  if (world.feedback.until > 0) world.feedback.until -= STEP;

  // Tiles sink, splash away, and are replaced the moment they leave.
  for (let i = 0; i < world.rack.length; i += 1) {
    const tile = world.rack[i];
    if (tile.gone > 0) {
      tile.gone += STEP;
      if (tile.gone >= SPLASH_SECONDS) {
        world.rack[i] = spawnTile(world);
        ensureVowels(world);
      }
      continue;
    }
    tile.age += STEP;
    if (tile.age >= tile.sink) {
      const wasSelected = tile.selected;
      if (wasSelected) world.current = world.current.filter((at) => at !== i);
      world.rack[i] = spawnTile(world);
      ensureVowels(world);
      events |= EVENT_SINK;
    }
  }

  if (typeof action.select === 'number') {
    const tile = world.rack[action.select];
    if (tile && !tile.gone) {
      if (tile.selected) {
        tile.selected = false;
        world.current = world.current.filter((at) => at !== action.select);
      } else if (world.current.length < 8) {
        tile.selected = true;
        world.current.push(action.select);
      }
    }
  }
  if (action.clear) {
    for (const index of world.current) world.rack[index].selected = false;
    world.current = [];
  }
  if (action.submit) events |= submitCurrent(world);
  return events;
}
