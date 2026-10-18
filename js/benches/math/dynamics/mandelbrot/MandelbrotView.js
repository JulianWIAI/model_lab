/**
 * MandelbrotView -- two-panel canvas: fractal (left) + escape-count profile (right).
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';

export class MandelbrotView {
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /** @param {import('./MandelbrotModel.js').MandelbrotModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c = cv.begin();
    const { width: w, height: h } = cv;

    // Fill entire background with surface colour
    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const pad = { left: 48, top: 20, bottom: h - 36 };
    const splitX = Math.floor(w * 0.55);

    // ── LEFT: Mandelbrot fractal ──────────────────────────────────────────
    const bounds = model.viewBounds();
    const axesL = new Axes(
      c,
      { left: pad.left, top: pad.top, right: splitX - 12, bottom: pad.bottom },
      [bounds.reMin, bounds.reMax], [bounds.imMin, bounds.imMax],
    );
    axesL.grid({ xLabel: 'Re(c)', yLabel: 'Im(c)' });

    // Render fractal as colored rectangles in the plot area
    const plotLeft = pad.left;
    const plotTop = pad.top;
    const plotW = splitX - 12 - pad.left;
    const plotH = pad.bottom - pad.top;
    if (plotW <= 0 || plotH <= 0) return;

    // Use a grid resolution proportional to plot size (capped for perf)
    const gw = Math.min(plotW, 200);
    const gh = Math.min(plotH, 150);
    const grid = model.computeGrid(gw, gh);
    const maxIter = model.maxIter;
    const cellW = plotW / gw;
    const cellH = plotH / gh;

    for (let py = 0; py < gh; py++) {
      for (let px = 0; px < gw; px++) {
        const n = grid[py * gw + px];
        if (n === maxIter) {
          c.fillStyle = '#000';
        } else {
          const t = n / maxIter;
          const hue = 240 - t * 240;
          c.fillStyle = `hsl(${hue}, 80%, 50%)`;
        }
        c.fillRect(plotLeft + px * cellW, plotTop + py * cellH, cellW + 0.5, cellH + 0.5);
      }
    }

    // ── RIGHT: escape-count profile along Im=0 ───────────────────────────
    const axesR = new Axes(
      c,
      { left: splitX + 20, top: pad.top, right: w - 12, bottom: pad.bottom },
      [bounds.reMin, bounds.reMax], [0, maxIter],
    );
    axesR.grid({ xLabel: 'Re(c)', yLabel: 'escape count' });

    // Sample escape counts along the real axis (Im=0)
    const nSamples = 200;
    const pts = [];
    for (let i = 0; i <= nSamples; i++) {
      const re = bounds.reMin + (bounds.reMax - bounds.reMin) * i / nSamples;
      const n = model.iterate(re, 0);
      pts.push([re, n]);
    }
    axesR.polyline(pts, { color: theme.color('--accent'), width: 1.5 });

    // Mark the cardioid boundary at Re=1/4
    if (bounds.reMin < 0.25 && bounds.reMax > 0.25) {
      const qx = axesR.x(0.25);
      c.strokeStyle = theme.color('--signal');
      c.lineWidth = 1;
      c.setLineDash([4, 3]);
      c.beginPath();
      c.moveTo(qx, pad.top);
      c.lineTo(qx, pad.bottom);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = theme.color('--text');
      c.font = '10px monospace';
      c.fillText('c=1/4', qx + 2, pad.top + 12);
    }

    // Info text
    c.fillStyle = theme.color('--text');
    c.font = '11px monospace';
    c.fillText(
      `zoom: ${model.zoom.toFixed(1)}x  maxIter: ${model.maxIter}`,
      pad.left + 4, pad.top + 14,
    );
  }
}
