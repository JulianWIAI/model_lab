/**
 * BayesCognitiveView -- P(C=1) vs cue separation (left) + estimate diagram (right).
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';
import { BayesCognitiveModel } from './BayesCognitiveModel.js';

export class BayesCognitiveView {
  constructor(canvasView) {
    this.canvasView = canvasView;
    this._cachedSweep = null;
    this._cachedKey = '';
  }

  /** @param {BayesCognitiveModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const pad = { left: 48, top: 20, bottom: h - 36 };
    const splitX = Math.floor(w * 0.55);

    // ── LEFT: P(C=1) vs separation ──────────────────────────────────────
    const sweepKey = `${model.sigma1}_${model.sigmaS}_${model.pCommon}`;
    if (this._cachedKey !== sweepKey) {
      this._cachedSweep = BayesCognitiveModel.separationSweep(
        model.sigma1, model.sigmaS, model.pCommon, 10, 100,
      );
      this._cachedKey = sweepKey;
    }

    const axesL = new Axes(
      c,
      { left: pad.left, top: pad.top, right: splitX - 12, bottom: pad.bottom },
      [0, 10], [0, 1],
    );
    axesL.grid({ xLabel: '|x₁ − x₂|', yLabel: 'P(C=1)' });

    const pts = this._cachedSweep.map(d => [d.sep, d.P]);
    axesL.polyline(pts, { color: theme.color('--accent'), width: 2 });

    // Mark current separation
    const sep = Math.abs(model.x1 - model.x2);
    const state = model.compute();
    if (sep <= 10) {
      const mx = axesL.x(sep);
      const my = axesL.y(state.P);
      c.fillStyle = theme.color('--signal');
      c.beginPath();
      c.arc(mx, my, 4, 0, 2 * Math.PI);
      c.fill();
    }

    // ── RIGHT: estimates diagram ────────────────────────────────────────
    const axesR = new Axes(
      c,
      { left: splitX + 20, top: pad.top, right: w - 12, bottom: pad.bottom },
      [-5, 10], [-1, 1],
    );
    axesR.grid({ xLabel: 'Position', yLabel: '' });

    // Cue positions as dots
    const cy1 = axesR.x(model.x1);
    const cy2 = axesR.x(model.x2);
    const midY = axesR.y(0);

    c.fillStyle = theme.color('--accent');
    c.beginPath();
    c.arc(cy1, midY - 15, 5, 0, 2 * Math.PI);
    c.fill();
    c.fillStyle = theme.color('--text');
    c.font = '10px monospace';
    c.fillText('x₁', cy1 - 6, midY - 24);

    c.fillStyle = theme.color('--third');
    c.beginPath();
    c.arc(cy2, midY - 15, 5, 0, 2 * Math.PI);
    c.fill();
    c.fillStyle = theme.color('--text');
    c.fillText('x₂', cy2 - 6, midY - 24);

    // Model-averaged estimate
    const maX = axesR.x(state.sAvg);
    c.fillStyle = theme.color('--signal');
    c.beginPath();
    c.arc(maX, midY + 15, 5, 0, 2 * Math.PI);
    c.fill();
    c.fillStyle = theme.color('--text');
    c.fillText('s_avg', maX - 12, midY + 30);

    // Info
    c.fillStyle = theme.color('--text');
    c.font = '11px monospace';
    c.fillText(
      `P(C=1)=${state.P.toFixed(4)}  sep=${sep.toFixed(2)}`,
      pad.left + 4, pad.top + 14,
    );
  }
}
