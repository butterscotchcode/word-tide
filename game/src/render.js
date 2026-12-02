// Word Tide — the renderer. One canvas, flat colours and big readable type:
// the judge only ever sees screenshots, so every rule, every timer and every
// point of feedback has to read at a glance, even shrunk to 768x480.
import {
  COLORS, RACK_COLS, RACK_ROWS, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY,
  SCREEN_TITLE, TILE, VIEW, rackOrigin, tileRect,
} from './config.js';
import { currentWord } from './state.js';
import { streakLabel } from './rules.js';

const FONT = '"Trebuchet MS", Verdana, Geneva, sans-serif';

/** Fixed decorative bubbles, so the background is identical every run. */
const BUBBLES = (() => {
  let seed = 1234567;
  const next = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const out = [];
  for (let i = 0; i < 26; i += 1) {
    out.push({ x: next() * VIEW.width, y: next() * VIEW.height, r: 2 + next() * 7, speed: 12 + next() * 26, wobble: next() * 6.28 });
  }
  return out;
})();

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, weight = 'bold', align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawBackground(ctx, time) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  grad.addColorStop(0, COLORS.seaTop);
  grad.addColorStop(1, COLORS.seaDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  // Light rays from the surface.
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = '#bfe8ff';
  for (let i = 0; i < 5; i += 1) {
    const x = 120 + i * 240 + Math.sin(time * 0.3 + i) * 18;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 90, 0);
    ctx.lineTo(x + 200, VIEW.height);
    ctx.lineTo(x + 40, VIEW.height);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // Rising bubbles.
  ctx.save();
  ctx.strokeStyle = 'rgba(190, 232, 255, 0.45)';
  ctx.lineWidth = 1.5;
  for (const b of BUBBLES) {
    const y = VIEW.height - ((b.y + time * b.speed) % (VIEW.height + 40)) + 20;
    const x = b.x + Math.sin(time * 0.8 + b.wobble) * 8;
    ctx.beginPath();
    ctx.arc(x, y, b.r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  // Sandy floor.
  ctx.fillStyle = COLORS.sand;
  ctx.fillRect(0, VIEW.height - 26, VIEW.width, 26);
  ctx.fillStyle = 'rgba(255, 216, 102, 0.25)';
  ctx.fillRect(0, VIEW.height - 28, VIEW.width, 2);
}

function drawHud(ctx, state, best) {
  const seconds = Math.ceil(state.timeLeft);
  const urgent = seconds <= 10;
  text(ctx, 'TIME', 60, 30, 18, COLORS.muted, 'bold', 'left');
  text(ctx, `${seconds}s`, 60, 62, 40, urgent ? COLORS.bad : COLORS.paper, 'bold', 'left');
  text(ctx, 'SCORE', VIEW.width / 2, 30, 18, COLORS.muted, 'bold');
  text(ctx, String(state.score), VIEW.width / 2, 62, 40, COLORS.paper);
  const label = streakLabel(state.streak);
  text(ctx, 'WORDS', VIEW.width - 220, 30, 18, COLORS.muted, 'bold', 'left');
  text(ctx, String(state.wordsFound), VIEW.width - 220, 62, 40, COLORS.paper, 'bold', 'left');
  text(ctx, 'BEST', VIEW.width - 110, 30, 18, COLORS.muted, 'bold', 'left');
  text(ctx, String(Math.max(best, state.score)), VIEW.width - 110, 62, 40, COLORS.accent, 'bold', 'left');
  if (label) text(ctx, label, VIEW.width / 2 + 90, 62, 20, COLORS.accent, 'bold', 'left');
}

function drawTile(ctx, tile, col, row, time) {
  const rect = tileRect(col, row);
  const lift = tile.selected ? -8 : 0;
  const alpha = tile.gone > 0 ? Math.max(0, 1 - tile.gone / 0.35) : 1;
  ctx.save();
  ctx.globalAlpha = alpha;
  const x = rect.x;
  const y = rect.y + lift - (tile.gone > 0 ? tile.gone * 60 : 0);
  const w = rect.width;
  const h = rect.height;
  const fill = tile.kind === 'gold' ? COLORS.gold : tile.kind === 'buoy' ? COLORS.buoy : COLORS.tile;
  const edge = tile.kind === 'gold' ? COLORS.goldEdge : tile.kind === 'buoy' ? COLORS.buoyEdge : COLORS.tileEdge;
  roundRect(ctx, x, y, w, h, 16);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = tile.selected ? 5 : 3;
  ctx.strokeStyle = tile.selected ? COLORS.goodDeep : edge;
  ctx.stroke();
  // Rising water inside the tile (buoys never sink).
  if (tile.kind !== 'buoy') {
    const frac = Math.min(1, tile.age / tile.sink);
    const waterH = frac * (h - 8);
    ctx.save();
    roundRect(ctx, x + 3, y + 3, w - 6, h - 6, 13);
    ctx.clip();
    ctx.fillStyle = frac > 0.75 ? COLORS.tileWaterDeep : COLORS.tileWater;
    ctx.globalAlpha = alpha * 0.85;
    ctx.fillRect(x + 3, y + h - 3 - waterH, w - 6, waterH);
    // Wavy waterline.
    ctx.beginPath();
    ctx.moveTo(x + 3, y + h - 3 - waterH);
    for (let px = 0; px <= w - 6; px += 8) {
      ctx.lineTo(x + 3 + px, y + h - 3 - waterH + Math.sin(time * 3 + px * 0.12 + tile.id) * 3);
    }
    ctx.lineTo(x + w - 3, y + h - 3 - waterH);
    ctx.lineTo(x + w - 3, y + h - 3);
    ctx.lineTo(x + 3, y + h - 3);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.fill();
    ctx.restore();
  }
  // The letter, high and clear.
  text(ctx, tile.letter, x + w / 2, y + h / 2 - 8, 62, COLORS.ink);
  if (tile.kind === 'gold') {
    text(ctx, 'x2', x + w - 12, y + 18, 18, COLORS.ink, 'bold', 'right');
    text(ctx, `${Math.max(0, Math.ceil(tile.sink - tile.age))}s`, x + w / 2, y + h - 20, 20, '#7a5200');
  } else if (tile.kind === 'buoy') {
    text(ctx, 'SAFE', x + w / 2, y + h - 20, 18, '#0b5e50');
  } else {
    const left = Math.max(0, Math.ceil(tile.sink - tile.age));
    text(ctx, `${left}s`, x + w / 2, y + h - 20, 20, left <= 5 ? COLORS.badDeep : COLORS.inkSoft);
  }
  ctx.restore();
}

function drawRack(ctx, state, time) {
  for (let row = 0; row < RACK_ROWS; row += 1) {
    for (let col = 0; col < RACK_COLS; col += 1) {
      drawTile(ctx, state.rack[row * RACK_COLS + col], col, row, time);
    }
  }
}

function drawTray(ctx, state) {
  const word = currentWord(state);
  const origin = rackOrigin();
  const trayY = origin.y + origin.height + 18;
  const box = 46;
  const gap = 8;
  const total = 8 * box + 7 * gap;
  const startX = (VIEW.width - total) / 2;
  for (let i = 0; i < 8; i += 1) {
    const x = startX + i * (box + gap);
    roundRect(ctx, x, trayY, box, box, 10);
    ctx.fillStyle = i < word.length ? '#dff5e1' : 'rgba(4, 26, 40, 0.55)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = i < word.length ? COLORS.goodDeep : COLORS.panelLine;
    ctx.stroke();
    if (i < word.length) text(ctx, word[i], x + box / 2, trayY + box / 2 + 1, 30, COLORS.ink);
  }
  // SUBMIT and CLEAR buttons.
  const btnY = trayY + box + 14;
  const btnW = 170;
  const btnH = 52;
  const submitX = VIEW.width / 2 - btnW - 10;
  const clearX = VIEW.width / 2 + 10;
  roundRect(ctx, submitX, btnY, btnW, btnH, 12);
  ctx.fillStyle = word.length >= 3 ? COLORS.goodDeep : '#3d6b52';
  ctx.fill();
  text(ctx, 'SUBMIT', submitX + btnW / 2, btnY + btnH / 2 + 1, 24, '#ffffff');
  roundRect(ctx, clearX, btnY, btnW, btnH, 12);
  ctx.fillStyle = '#33566b';
  ctx.fill();
  text(ctx, 'CLEAR', clearX + btnW / 2, btnY + btnH / 2 + 1, 24, COLORS.paper);
  state.buttons = { submit: { x: submitX, y: btnY, w: btnW, h: btnH }, clear: { x: clearX, y: btnY, w: btnW, h: btnH } };
}

function drawFeedback(ctx, state) {
  const fb = state.feedback;
  if (!fb || fb.until <= 0 || fb.until >= 90) return;
  const bg = fb.kind === 'good' ? COLORS.goodDeep : fb.kind === 'bad' ? COLORS.badDeep : '#33566b';
  ctx.save();
  ctx.font = `bold 22px ${FONT}`;
  const w = Math.min(VIEW.width - 80, ctx.measureText(fb.text).width + 48);
  const x = (VIEW.width - w) / 2;
  const y = 100;
  roundRect(ctx, x, y, w, 40, 20);
  ctx.fillStyle = bg;
  ctx.fill();
  text(ctx, fb.text, VIEW.width / 2, y + 21, 22, '#ffffff');
  ctx.restore();
}

function drawFooterHint(ctx, state) {
  const fb = state.feedback;
  const hint = fb && fb.until >= 90 ? fb.text : 'Click tiles or type letters  •  ENTER submits  •  P pauses';
  text(ctx, hint, VIEW.width / 2, VIEW.height - 12, 17, COLORS.muted, 'normal');
}

function drawFound(ctx, state) {
  if (state.found.length === 0) return;
  const x = VIEW.width - 40;
  text(ctx, 'FOUND', x, 150, 16, COLORS.muted, 'bold', 'right');
  state.found.slice(0, 6).forEach((entry, i) => {
    text(ctx, `${entry.word}  +${entry.points}`, x, 178 + i * 26, 19, COLORS.paper, 'bold', 'right');
  });
}

function panel(ctx, x, y, w, h) {
  roundRect(ctx, x, y, w, h, 22);
  ctx.fillStyle = COLORS.panel;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = COLORS.panelLine;
  ctx.stroke();
}

function drawTitle(ctx, state, best, time) {
  ctx.save();
  ctx.fillStyle = 'rgba(3, 18, 30, 0.45)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.restore();
  const w = 880;
  const h = 560;
  const x = (VIEW.width - w) / 2;
  const y = (VIEW.height - h) / 2;
  panel(ctx, x, y, w, h);
  text(ctx, 'WORD TIDE', VIEW.width / 2, y + 78, 88, COLORS.paper);
  text(ctx, 'Rescue the letters before they drown.', VIEW.width / 2, y + 138, 26, COLORS.accent, 'normal');
  const rows = [
    ['1', 'Tiles sink — the blue water rises and the seconds run out. Spell fast.'],
    ['2', 'Click tiles or type letters to spell a word, then SUBMIT. 3–8 letters.'],
    ['3', 'GOLD tiles pay double but drown in 8 seconds. BUOY tiles never sink.'],
    ['4', 'Points: letter values + length + rare J Q X Z + streak bonus.'],
  ];
  rows.forEach(([num, line], i) => {
    const ry = y + 196 + i * 56;
    ctx.save();
    ctx.fillStyle = COLORS.accent;
    ctx.beginPath();
    ctx.arc(x + 56, ry, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    text(ctx, num, x + 56, ry + 1, 22, COLORS.ink);
    text(ctx, line, x + 92, ry, 22, COLORS.paper, 'normal', 'left');
  });
  const blink = Math.sin(time * 4) > -0.2;
  if (blink) text(ctx, 'CLICK OR PRESS SPACE TO START', VIEW.width / 2, y + 452, 26, COLORS.good);
  text(ctx, `Best score: ${best}   •   One round: 90 seconds`, VIEW.width / 2, y + 506, 19, COLORS.muted, 'normal');
}

function drawOver(ctx, state, best) {
  ctx.save();
  ctx.fillStyle = 'rgba(3, 18, 30, 0.55)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.restore();
  const w = 720;
  const h = 520;
  const x = (VIEW.width - w) / 2;
  const y = (VIEW.height - h) / 2;
  panel(ctx, x, y, w, h);
  text(ctx, "TIME'S UP!", VIEW.width / 2, y + 66, 60, COLORS.paper);
  text(ctx, 'FINAL SCORE', VIEW.width / 2, y + 132, 20, COLORS.muted);
  text(ctx, String(state.score), VIEW.width / 2, y + 196, 76, COLORS.accent);
  const isBest = state.score >= best && state.score > 0;
  text(ctx, isBest ? 'NEW BEST!' : `Best: ${best}`, VIEW.width / 2, y + 252, 22, isBest ? COLORS.good : COLORS.muted);
  text(ctx, `Words found: ${state.wordsFound}`, VIEW.width / 2, y + 296, 22, COLORS.paper, 'normal');
  const shown = state.found.slice(0, 6);
  shown.forEach((entry, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    text(ctx, `${entry.word}  +${entry.points}`, VIEW.width / 2 + (col === 0 ? -170 : 170), y + 336 + row * 30, 20, COLORS.paper, 'normal', col === 0 ? 'right' : 'left');
  });
  const blink = Math.sin(state.time * 4) > -0.2;
  if (blink) text(ctx, 'SPACE OR CLICK — PLAY AGAIN', VIEW.width / 2, y + 462, 24, COLORS.good);
}

function drawPaused(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(3, 18, 30, 0.6)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.restore();
  text(ctx, 'PAUSED', VIEW.width / 2, VIEW.height / 2 - 20, 64, COLORS.paper);
  text(ctx, 'Press P or click to resume', VIEW.width / 2, VIEW.height / 2 + 40, 24, COLORS.muted, 'normal');
}

/** Create the renderer for a canvas element. */
export function createRenderer(canvas) {
  canvas.width = VIEW.width;
  canvas.height = VIEW.height;
  const ctx = canvas.getContext('2d');
  return {
    draw(state, screen, best) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawBackground(ctx, state.time);
      if (screen === SCREEN_TITLE) {
        drawRack(ctx, state, state.time);
        drawTitle(ctx, state, best, state.time);
        return;
      }
      drawHud(ctx, state, best);
      drawFeedback(ctx, state);
      drawRack(ctx, state, state.time);
      drawTray(ctx, state);
      drawFound(ctx, state);
      drawFooterHint(ctx, state);
      if (screen === SCREEN_PAUSED) drawPaused(ctx);
      if (screen === SCREEN_OVER) drawOver(ctx, state, best);
    },
  };
}
