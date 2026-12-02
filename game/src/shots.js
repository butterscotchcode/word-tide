// Word Tide — deterministic screenshot scenes. Each one plays the real rules
// forward from a fresh world for a fixed number of steps, steered by a simple
// autopilot (scan the word list for the longest word the rack can spell, pick
// its tiles, submit), so every frame is what a short real game looks like and
// the same seed always gives the same frame.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, STEP } from './config.js';
import { WORDS } from './words.js';
import { resetWorld, stepWorld } from './state.js';

// Longest words first: the autopilot prefers a showy play over a short one.
const WORDS_LONG_FIRST = [...WORDS].sort((a, b) => b.length - a.length);

/** The longest word the free tiles can spell, with the tiles to pick. */
function findPlay(world) {
  const free = [];
  for (let i = 0; i < world.rack.length; i += 1) {
    if (!world.rack[i].gone && !world.rack[i].selected) free.push(i);
  }
  for (const word of WORDS_LONG_FIRST) {
    if (word.length > free.length) continue;
    const indices = [];
    const used = new Set();
    let ok = true;
    for (const ch of word.toUpperCase()) {
      const at = free.find((i) => !used.has(i) && world.rack[i].letter === ch);
      if (at === undefined) {
        ok = false;
        break;
      }
      used.add(at);
      indices.push(at);
    }
    if (ok) return { word, indices };
  }
  return null;
}

/**
 * One autopilot beat: pick the next tile of the planned word, or submit when
 * the word is fully picked, or plan a new word. `pilot` is the autopilot's
 * scratch state, kept outside the world so the game never sees it.
 */
function pilotBeat(world, pilot) {
  if (!pilot.plan) {
    pilot.plan = findPlay(world);
    pilot.next = 0;
    // No word on this rack: let the tide run so fresh letters float up.
    if (!pilot.plan) stepWorld(world);
    return;
  }
  if (pilot.next < pilot.plan.indices.length) {
    stepWorld(world, { select: pilot.plan.indices[pilot.next] });
    pilot.next += 1;
    return;
  }
  stepWorld(world, { submit: true });
  pilot.plan = null;
  pilot.next = 0;
}

/** Run the world forward `seconds` of game time, one autopilot beat per step. */
function autoplay(world, seconds) {
  const pilot = { plan: null, next: 0 };
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i += 1) {
    if (world.over) break;
    pilotBeat(world, pilot);
  }
}

/**
 * Set `world` to the named scene (start, play, twist or end) and return the
 * screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  resetWorld(world);
  if (name === 'play') {
    // Play until two words have scored and the green banner is fresh.
    const pilot = { plan: null, next: 0 };
    const limit = Math.round(45 / STEP);
    for (let i = 0; i < limit; i += 1) {
      if (world.over) break;
      pilotBeat(world, pilot);
      if (world.wordsFound >= 2 && world.feedback.kind === 'good' && world.feedback.until > 1.5) break;
    }
    return { screen: SCREEN_PLAY, best: world.score };
  }
  if (name === 'twist') {
    // A late-round squeeze: 12 seconds left, a gold tile drowning in 2.
    autoplay(world, 20);
    world.timeLeft = 12;
    const candidates = world.rack.filter((t) => !t.gone && t.kind !== 'buoy');
    if (candidates.length > 0) {
      const tile = candidates[0];
      tile.kind = 'gold';
      tile.sink = 8;
      tile.age = 6;
    }
    stepWorld(world);
    stepWorld(world);
    return { screen: SCREEN_PLAY, best: world.score };
  }
  if (name === 'end') {
    autoplay(world, 200);
    if (!world.over) {
      world.timeLeft = 0;
      stepWorld(world);
    }
    return { screen: SCREEN_OVER, best: world.score };
  }
  // Anything else is the title: five seconds of the tide rolling in.
  for (let i = 0; i < Math.round(5 / STEP); i += 1) stepWorld(world);
  return { screen: SCREEN_TITLE, best: 0 };
}
