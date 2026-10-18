/**
 * LyapunovView -- two-panel canvas: lambda(r) curve (left) + orbit diagram (right).
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';

export class LyapunovView {
  constructor(canvasView) {
    this.canvasView = canvasView;
    this._sweepCache = null;
    this._lastR = null;
  }

  /** @param {import('./LyapunovModel.js').LyapunovModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const pad = { left: 48, top: 20, bottom: h - 36 };
    const splitX = Math.floor(w * 0.55);

    // ── LEFT: lambda(r) sweep ──────────────────────────────────────────
    // Cache the sweep to avoid recomputing on every frame
    if (!this._sweepCache) {
      this._sweepCache = model.lyapunovSweep(2.5, 4, 150);
    }

    const axesL = new Axes(
      c,
      { left: pad.left, top: pad.top, right: splitX - 12, bottom: pad.bottom },
      [2.5, 4], [-2, 1],
    );
    axesL.grid({ xLabel: 'r', yLabel: '\u03BB (Lyapunov)' });

    // Plot lambda vs r
    const pts = this._sweepCache
      .filter(p => isFinite(p.lambda) && p.lambda > -2)
      .map(p => [p.r, p.lambda]);
    if (pts.length > 1) {
      axesL.polyline(pts, { color: theme.color('--accent'), width: 1.5 });
    }

    // Zero line
    const y0 = axesL.y(0);
    c.strokeStyle = theme.color('--muted');
    c.lineWidth = 1;
    c.setLineDash([4, 3]);
    c.beginPath();
    c.moveTo(pad.left, y0);
    c.lineTo(splitX - 12, y0);
    c.stroke();
    c.setLineDash([]);

    // Mark current r
    const rx = axesL.x(model.r);
    c.strokeStyle = theme.color('--signal');
    c.lineWidth = 1.5;
    c.setLineDash([4, 3]);
    c.beginPath();
    c.moveTo(rx, pad.top);
    c.lineTo(rx, pad.bottom);
    c.stroke();
    c.setLineDash([]);

    // ── RIGHT: orbit time series ─────────────────────────────────────────
    const axesR = new Axes(
      c,
      { left: splitX + 20, top: pad.top, right: w - 12, bottom: pad.bottom },
      [0, 100], [0, 1],
    );
    axesR.grid({ xLabel: 'step', yLabel: 'x' });

    // Iterate orbit
    const f = (x) => model.r * x * (1 - x);
    let x = model.x0;
    // Burn-in
    for (let i = 0; i < 200; i++) x = f(x);
    const orbitPts = [];
    for (let i = 0; i < 100; i++) {
      x = f(x);
      if (x < 0 || x > 1) break;
      orbitPts.push([i, x]);
    }
    if (orbitPts.length > 1) {
      axesR.polyline(orbitPts, { color: theme.color('--accent'), width: 1 });
    }

    // Readout text
    const { lambda } = model.benettin(model.r, model.x0, 5000, 500);
    c.fillStyle = theme.color('--text');
    c.font = '11px monospace';
    c.fillText(
      `r=${model.r.toFixed(3)}  \u03BB=${isFinite(lambda) ? lambda.toFixed(4) : '-\u221E'}`,
      pad.left + 4, pad.top + 14,
    );
  }
}
