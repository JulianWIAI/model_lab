/**
 * HopfieldView — visualise probe, stored pattern and retrieved state.
 *
 * Left (55%): three 2D grids side by side: stored pattern, probe (noisy), retrieved state.
 * Right (45%): overlap bar, energy trace sparkline.
 *
 * Grids use √N × √N layout (near-square).
 */
import { theme } from '../../../../core/Theme.js';

export class HopfieldView {
  /** @param {import('../../../../core/CanvasView.js').CanvasView} canvasView */
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /**
   * @param {import('./HopfieldModel.js').HopfieldModel} model
   * @param {number[]} probe          noisy probe state ±1 array
   * @param {number[]} retrieved      retrieved/recalled state ±1 array
   * @param {number}   patternIdx     which stored pattern to compare against
   */
  draw(model, probe, retrieved, patternIdx = 0) {
    const cv = this.canvasView;
    const c  = cv.begin();
    const { width: W, height: H } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, W, H);

    const split = Math.floor(W * 0.75);
    this._drawGrids(c, model, probe, retrieved, patternIdx, 0, split, H);
    this._drawOverlap(c, model, probe, retrieved, patternIdx, split, W, H);
  }

  /** Near-square grid dimensions: ceil(√N) cols, ceil(N/cols) rows. */
  _gridDims(N) {
    const cols = Math.ceil(Math.sqrt(N));
    const rows = Math.ceil(N / cols);
    return { cols, rows };
  }

  /**
   * Draw a single grid (pattern as 2D near-square grid).
   * @param {CanvasRenderingContext2D} c
   * @param {number[]} state  ±1 array
   * @param {string} label
   * @param {string} activeColor
   * @param {number} x0, y0, maxW, maxH  bounding box
   */
  _drawSingleGrid(c, state, label, activeColor, x0, y0, maxW, maxH) {
    const N = state.length;
    const { cols, rows } = this._gridDims(N);
    const cs = Math.max(2, Math.min(Math.floor(maxW / cols), Math.floor((maxH - 14) / rows)));
    const gW = cs * cols;
    const gH = cs * rows;
    const gx = x0 + Math.floor((maxW - gW) / 2);
    const gy = y0 + 14;

    // Label
    c.save();
    c.fillStyle = theme.color('--muted');
    c.font = '10px system-ui, sans-serif';
    c.textAlign = 'center';
    c.fillText(label, x0 + maxW / 2, y0 + 10);
    c.restore();

    for (let i = 0; i < N; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cx = gx + col * cs;
      const cy = gy + row * cs;
      c.fillStyle = state[i] === 1 ? activeColor : theme.color('--surface');
      c.fillRect(cx, cy, cs - 1, cs - 1);
      c.strokeStyle = theme.color('--line');
      c.lineWidth = 0.3;
      c.strokeRect(cx, cy, cs - 1, cs - 1);
    }
  }

  _drawGrids(c, model, probe, retrieved, patternIdx, x0, x1, H) {
    const areaW = x1 - x0;
    const padT = 8, padB = 8;
    const gridH = H - padT - padB;
    const colW = Math.floor(areaW / 3);

    const pat = model.patterns[patternIdx];

    this._drawSingleGrid(c, pat,       'stored',    theme.color('--muted'),       x0,             padT, colW, gridH);
    this._drawSingleGrid(c, probe,     'probe',     theme.color('--signal'),      x0 + colW,      padT, colW, gridH);
    this._drawSingleGrid(c, retrieved, 'retrieved', theme.color('--accent'),      x0 + 2 * colW,  padT, colW, gridH);

    // divider
    c.save();
    c.strokeStyle = theme.color('--line');
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x1, 0); c.lineTo(x1, H);
    c.stroke();
    c.restore();
  }

  _drawOverlap(c, model, probe, retrieved, patternIdx, x0, W, H) {
    const cx = x0 + Math.floor((W - x0) / 2);
    const mInit  = model.overlapWith(probe,     patternIdx);
    const mFinal = model.overlapWith(retrieved, patternIdx);

    // Overlap bar for final state
    const barW = Math.floor((W - x0) * 0.75);
    const barH = 14;
    const barX = x0 + Math.floor(((W - x0) - barW) / 2);

    let yOff = 20;

    c.save();
    c.fillStyle = theme.color('--muted');
    c.font = '10px system-ui, sans-serif';
    c.textAlign = 'center';
    c.fillText('Initial overlap m₀', cx, yOff);
    yOff += 12;
    this._drawBar(c, mInit, barX, yOff, barW, barH);
    yOff += barH + 4;
    c.fillStyle = theme.color('--muted');
    c.font = '9px system-ui';
    c.textAlign = 'center';
    c.fillText(mInit.toFixed(3), cx, yOff + 10);
    yOff += 20;

    c.fillStyle = theme.color('--muted');
    c.font = '10px system-ui, sans-serif';
    c.fillText('Final overlap m_f', cx, yOff);
    yOff += 12;
    this._drawBar(c, mFinal, barX, yOff, barW, barH);
    yOff += barH + 4;
    c.fillStyle = theme.color('--muted');
    c.font = '9px system-ui';
    c.textAlign = 'center';
    c.fillText(mFinal.toFixed(3), cx, yOff + 10);
    c.restore();
  }

  _drawBar(c, val, barX, barY, barW, barH) {
    c.save();
    c.fillStyle = theme.color('--grid');
    c.fillRect(barX, barY, barW, barH);
    const mClamped = Math.max(-1, Math.min(1, val ?? 0));
    const fillW = Math.floor(((mClamped + 1) / 2) * barW);
    c.fillStyle = mClamped >= 0 ? theme.color('--good') : theme.color('--signal');
    c.fillRect(barX, barY, fillW, barH);
    c.strokeStyle = theme.color('--muted');
    c.strokeRect(barX, barY, barW, barH);
    // Centre tick
    c.beginPath();
    c.moveTo(barX + Math.floor(barW / 2), barY);
    c.lineTo(barX + Math.floor(barW / 2), barY + barH);
    c.strokeStyle = theme.color('--line');
    c.stroke();
    c.restore();
  }
}
