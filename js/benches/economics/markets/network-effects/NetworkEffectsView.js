/**
 * NetworkEffectsView — two panels: ODE trajectory and phase portrait f(x).
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';

export class NetworkEffectsView {
  /** @param {import('../../../../core/CanvasView.js').CanvasView} canvasView */
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /**
   * @param {import('./NetworkEffectsModel.js').NetworkEffectsModel} model
   * @param {Array<{t: number, x: number}>} traj  trajectory data
   */
  draw(model, traj) {
    const cv = this.canvasView;
    const c  = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const splitX = Math.floor(w * 0.55);
    const margin = { left: 52, top: 18, bottom: h - 38 };

    const T = traj[traj.length - 1].t;

    // ── LEFT: trajectory ──
    const axL = new Axes(
      c,
      { left: margin.left, top: margin.top, right: splitX - 8, bottom: margin.bottom },
      [0, T],
      [0, 1],
    );
    axL.grid({
      xLabel: 'time t',
      yLabel: 'adoption fraction x',
      xTicks: [0, T * 0.25, T * 0.5, T * 0.75, T],
      xFormat: v => v.toFixed(0),
      yFormat: v => v.toFixed(2),
    });

    // Tipping point horizontal line
    const xs = model.tippingPoint();
    if (xs > 0 && xs < 1) {
      c.save();
      c.strokeStyle = theme.color('--accent2', '--accent');
      c.lineWidth = 1;
      c.setLineDash([5, 5]);
      c.beginPath();
      c.moveTo(axL.box.left, axL.y(xs));
      c.lineTo(axL.box.right, axL.y(xs));
      c.stroke();
      c.setLineDash([]);
      c.restore();
    }

    // Trajectory
    const trajPts = traj.map(pt => [pt.t, Math.max(0, Math.min(1, pt.x))]);
    axL.polyline(trajPts, { color: theme.color('--signal'), width: 2 });

    // ── RIGHT: phase portrait f(x) vs x ──
    const fPts = [];
    for (let j = 0; j <= 200; j++) {
      const xv = j / 200;
      fPts.push([xv, model.f(xv)]);
    }
    const fVals = fPts.map(p => p[1]);
    const fMax = Math.max(0.01, ...fVals);
    const fMin = Math.min(-0.01, ...fVals);

    const axR = new Axes(
      c,
      { left: splitX + 22, top: margin.top, right: w - 12, bottom: margin.bottom },
      [0, 1],
      [fMin * 1.1, fMax * 1.1],
    );
    axR.grid({
      xLabel: 'adoption x',
      yLabel: 'dx/dt',
      xTicks: [0, 0.25, 0.5, 0.75, 1],
      xFormat: v => v.toFixed(2),
      yFormat: v => v.toFixed(3),
    });

    // Zero line
    c.save();
    c.strokeStyle = theme.color('--text-secondary', '--accent');
    c.lineWidth = 0.5;
    c.setLineDash([2, 4]);
    c.beginPath();
    c.moveTo(axR.box.left, axR.y(0));
    c.lineTo(axR.box.right, axR.y(0));
    c.stroke();
    c.setLineDash([]);
    c.restore();

    axR.polyline(fPts, { color: theme.color('--accent'), width: 2 });

    // Mark tipping point
    if (xs > 0 && xs < 1) {
      c.save();
      c.fillStyle = theme.color('--accent2', '--signal');
      c.beginPath();
      c.arc(axR.x(xs), axR.y(0), 5, 0, 2 * Math.PI);
      c.fill();
      c.restore();
    }
  }
}
