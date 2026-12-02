// Word Tide — configuration. Every tunable number lives here, so the rules,
// the renderer and the input code all agree on the same board.
export const VIEW = { width: 1280, height: 720 };
export const STEP = 1 / 60;
export const ROUND_SECONDS = 90;
export const RACK_COLS = 3;
export const RACK_ROWS = 3;
export const TILE = 112;
export const TILE_GAP = 14;
export const SINK_NORMAL_MIN = 16;
export const SINK_NORMAL_MAX = 26;
export const SINK_GOLD = 8;
export const GOLD_CHANCE = 0.12;
export const BUOY_CHANCE = 0.08;
export const MAX_GOLD = 2;
export const MAX_BUOY = 1;
export const MIN_WORD = 3;
export const MAX_WORD = 8;
export const BEST_KEY = 'word-tide-best';

// Screens the game moves between.
export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

// Board layout, shared by the renderer and the input code so a click on a tile
// and the tile drawn on screen always agree.
export function rackOrigin() {
  const width = RACK_COLS * TILE + (RACK_COLS - 1) * TILE_GAP;
  const height = RACK_ROWS * TILE + (RACK_ROWS - 1) * TILE_GAP;
  return { x: (VIEW.width - width) / 2, y: 140, width, height };
}

export function tileRect(col, row) {
  const origin = rackOrigin();
  return {
    x: origin.x + col * (TILE + TILE_GAP),
    y: origin.y + row * (TILE + TILE_GAP),
    width: TILE,
    height: TILE,
  };
}

// Palette: deep water, bright tiles, readable feedback.
export const COLORS = {
  seaTop: '#0e4d6e',
  seaDeep: '#062a42',
  sand: '#0a2f47',
  panel: 'rgba(4, 26, 40, 0.82)',
  panelLine: '#2e7ea6',
  tile: '#f4ead2',
  tileEdge: '#c9b183',
  tileWater: '#2f9fd8',
  tileWaterDeep: '#1673a8',
  gold: '#f7b731',
  goldEdge: '#d18f0b',
  buoy: '#2bc0a8',
  buoyEdge: '#14957f',
  ink: '#17303f',
  inkSoft: '#4d6b7d',
  paper: '#f7f3e8',
  muted: '#9fc3d4',
  good: '#7ee787',
  goodDeep: '#2da44e',
  bad: '#ff7b72',
  badDeep: '#cf222e',
  accent: '#ffd866',
};
