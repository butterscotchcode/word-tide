// Word Tide — input. Mouse clicks and key presses become a queue of actions
// the game loop drains one per fixed step, so fast typing never drops a tile.
// Clicks are mapped through the same tile rectangles the renderer draws.
import { RACK_COLS, RACK_ROWS, VIEW, tileRect } from './config.js';

export const ACTION_CONFIRM = 'confirm';
export const ACTION_PAUSE = 'pause';

/** Hit-test a canvas point against the rack. Returns a tile index or -1. */
export function tileAt(x, y) {
  for (let row = 0; row < RACK_ROWS; row += 1) {
    for (let col = 0; col < RACK_COLS; col += 1) {
      const r = tileRect(col, row);
      if (x >= r.x && x < r.x + r.width && y >= r.y && y < r.y + r.height) {
        return row * RACK_COLS + col;
      }
    }
  }
  return -1;
}

function pointIn(rect, x, y) {
  return rect && x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h;
}

/** Wire a canvas and a world to the input queue. */
export function createInput(canvas, world) {
  const queue = [];
  const push = (action) => queue.push(action);

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
      y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
    };
  }

  canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = canvasPoint(event);
    const buttons = world.buttons;
    // World actions use the shape stepWorld expects: { select } / { submit } /
    // { clear }. Confirm and pause keep a `type` and are handled by the loop.
    if (buttons && pointIn(buttons.submit, x, y)) return push({ submit: true });
    if (buttons && pointIn(buttons.clear, x, y)) return push({ clear: true });
    const tile = tileAt(x, y);
    if (tile >= 0) return push({ select: tile });
    return push({ type: ACTION_CONFIRM });
  });

  // A click anywhere also counts as a confirm on title / game-over screens;
  // the game loop decides what a confirm does on each screen.

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key;
    if (key === ' ' || key === 'Enter') {
      event.preventDefault();
      if (key === 'Enter') return push({ submit: true });
      return push({ type: ACTION_CONFIRM });
    }
    if (key === 'Backspace' || key === 'Delete') {
      event.preventDefault();
      return push({ clear: true });
    }
    if (key === 'p' || key === 'P' || key === 'Escape') return push({ type: ACTION_PAUSE });
    if (/^[a-zA-Z]$/.test(key)) {
      const letter = key.toUpperCase();
      for (let i = 0; i < world.rack.length; i += 1) {
        const tile = world.rack[i];
        if (!tile.gone && !tile.selected && tile.letter === letter) {
          return push({ select: i });
        }
      }
    }
    return undefined;
  });

  return {
    /** Drain every queued action, oldest first. */
    takeActions() {
      return queue.splice(0, queue.length);
    },
  };
}
