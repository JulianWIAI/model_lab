/**
 * MatchingLawView -- generalised matching (left) + Herrnstein hyperbola (right).
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';
import { MatchingLawModel } from './MatchingLawModel.js';

export class MatchingLawView {
  constructor(canvasView) {
    this.canvasView = canvasView;
    this._cachedMatchKey = '';
    this._cachedMatchPts = null;
    this._cachedHypKey = '';
    this._cachedHypPts = null;
  }

  /** @param {MatchingLawModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const pad = { left: 48, top: 20, bottom: h - 36 };
    const splitX = Math.floor(w * 0.55);

    // ── LEFT: Generalised matching B1/B2 vs R1/R2 ──────────────────────
    const matchKey = `${model.a}_${model.b}`;
    if (this._cachedMatchKey !== matchKey) {
      this._cachedMatchPts = MatchingLawModel.matchingSweep(model.a, model.b, 5, 100);
      this._cachedMatchKey = matchKey;
    }

    const maxB = Math.max(5, model.b * Math.pow(5, model.a) * 1.1);
    const axesL = new Axes(
      c,
      { left: pad.left, top: pad.top, right: splitX - 12, bottom: pad.bottom },
      [0, 5], [0, Math.min(maxB, 20)],
    );
    axesL.grid({ xLabel: 'R₁/R₂', yLabel: 'B₁/B₂' });

    // Strict matching line (a=1, b=1) for reference
    axesL.polyline([[0, 0], [5, 5]], {
      color: theme.color('--muted'),
      width: 1,
    });

    // Generalised matching curve
    const matchPts = this._cachedMatchPts.map(d => [d.ratio, d.B]);
    axesL.polyline(matchPts, {
      color: theme.color('--accent'),
      width: 2,
    });

    // ── RIGHT: Herrnstein hyperbola ─────────────────────────────────────
    const hypKey = `${model.k}_${model.Re}`;
    if (this._cachedHypKey !== hypKey) {
      this._cachedHypPts = MatchingLawModel.hyperbolaSweep(model.k, model.Re, 100, 100);
      this._cachedHypKey = hypKey;
    }

    const axesR = new Axes(
      c,
      { left: splitX + 20, top: pad.top, right: w - 12, bottom: pad.bottom },
      [0, 100], [0, model.k * 1.1],
    );
    axesR.grid({ xLabel: 'R', yLabel: 'B = kR/(R+Re)' });

    const hypPts = this._cachedHypPts.map(d => [d.R, d.B]);
    axesR.polyline(hypPts, {
      color: theme.color('--accent'),
      width: 2,
    });

    // Mark half-maximum at R = Re
    const hx = axesR.x(model.Re);
    const hy = axesR.y(model.k / 2);
    c.fillStyle = theme.color('--signal');
    c.beginPath();
    c.arc(hx, hy, 4, 0, 2 * Math.PI);
    c.fill();
    c.fillStyle = theme.color('--text');
    c.font = '10px monospace';
    c.fillText('R=Re', hx + 6, hy - 6);

    // Info
    c.fillStyle = theme.color('--text');
    c.font = '11px monospace';
    c.fillText(
      `a=${model.a.toFixed(2)} b=${model.b.toFixed(2)} k=${model.k} Re=${model.Re}`,
      pad.left + 4, pad.top + 14,
    );
  }
}
