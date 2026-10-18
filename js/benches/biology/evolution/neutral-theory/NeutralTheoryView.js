/**
 * NeutralTheoryView — plot of t_fix and t_loss vs p₀.
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';

export class NeutralTheoryView {
  /** @param {import('../../../../core/CanvasView.js').CanvasView} canvasView */
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /** @param {import('./NeutralTheoryModel.js').NeutralTheoryModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c  = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const margin = { left: 60, top: 18, right: w - 12, bottom: h - 38 };
    const N = model.N;

    // Build t_fix and t_loss curves across p₀
    const nPts = 180;
    const fixPts = [], lossPts = [];
    let maxT = 1;
    for (let j = 1; j < nPts; j++) {
      const p = j / nPts;
      try {
        const tf  = -4 * N * (1 - p) * Math.log(1 - p) / p;
        const tl  = -4 * N * p * Math.log(p) / (1 - p);
        fixPts.push([p, tf]);
        lossPts.push([p, tl]);
        maxT = Math.max(maxT, tf, tl);
      } catch (_) { /* skip boundary */ }
    }

    const ax = new Axes(
      c,
      { left: margin.left, top: margin.top, right: margin.right, bottom: margin.bottom },
      [0, 1],
      [0, maxT * 1.05],
    );
    ax.grid({
      xLabel: 'initial frequency p₀',
      yLabel: 'mean conditional time (gen)',
      xTicks: [0, 0.25, 0.5, 0.75, 1],
      xFormat: v => v.toFixed(2),
      yFormat: v => v.toFixed(0),
    });

    ax.polyline(fixPts,  { color: theme.color('--signal'), width: 2.5 });
    ax.polyline(lossPts, { color: theme.color('--accent'), width: 2.5 });

    // Legend
    c.save();
    c.font = '12px sans-serif';
    c.fillStyle = theme.color('--signal');
    c.fillText('t_fix (conditioned on fixation)', margin.left + 8, margin.top + 14);
    c.fillStyle = theme.color('--accent');
    c.fillText('t_loss (conditioned on loss)', margin.left + 8, margin.top + 30);
    c.restore();

    // Current p₀ marker
    try {
      const tf = model.tFix(), tl = model.tLoss();
      c.save();
      c.fillStyle = theme.color('--signal');
      c.beginPath();
      c.arc(ax.x(model.p0), ax.y(tf), 5, 0, 2 * Math.PI);
      c.fill();
      c.fillStyle = theme.color('--accent');
      c.beginPath();
      c.arc(ax.x(model.p0), ax.y(tl), 5, 0, 2 * Math.PI);
      c.fill();
      c.restore();
    } catch (_) {}
  }
}
