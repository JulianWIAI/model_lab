/**
 * SpecialRelativityView — two-panel canvas visualisation.
 *
 * Left panel:  γ vs β curve (0..0.9999) with current β marked.
 * Right panel: time dilation and length contraction vs β.
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';

const C0 = 299_792_458;

export class SpecialRelativityView {
  /** @param {import('../../../../core/CanvasView.js').CanvasView} canvasView */
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /** @param {import('./SpecialRelativityModel.js').SpecialRelativityModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c  = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const splitX = Math.floor(w * 0.55);
    const margin = { left: 56, top: 18, bottom: h - 38 };

    // ── LEFT PANEL: γ vs β ──
    const nPts = 400;
    const betaMax = 0.9999;
    const gammaPts = [];
    for (let j = 0; j <= nPts; j++) {
      const b = (j / nPts) * betaMax;
      const g = 1 / Math.sqrt((1 - b) * (1 + b));
      gammaPts.push([b, g]);
    }
    const maxG = Math.min(10, gammaPts[gammaPts.length - 1][1]) * 1.05;

    const axL = new Axes(
      c,
      { left: margin.left, top: margin.top, right: splitX - 8, bottom: margin.bottom },
      [0, betaMax],
      [1, maxG],
    );
    axL.grid({
      xLabel: 'β = v/c',
      yLabel: 'γ (Lorentz factor)',
      xTicks: [0, 0.25, 0.5, 0.75, 1],
      xFormat: v => v.toFixed(2),
      yFormat: v => v.toFixed(1),
    });

    // γ curve (clip to maxG)
    const clippedPts = gammaPts.filter(p => p[1] <= maxG);
    axL.polyline(clippedPts, { color: theme.color('--accent'), width: 2.5 });

    // Current β marker
    const beta = model.beta;
    const gCur = model.gamma();
    if (gCur <= maxG) {
      c.save();
      c.strokeStyle = theme.color('--signal');
      c.lineWidth = 1;
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(axL.x(beta), axL.box.top);
      c.lineTo(axL.x(beta), axL.box.bottom);
      c.stroke();
      c.setLineDash([]);
      c.restore();

      c.save();
      c.fillStyle = theme.color('--signal');
      c.beginPath();
      c.arc(axL.x(beta), axL.y(gCur), 5, 0, 2 * Math.PI);
      c.fill();
      c.restore();
    }

    // ── RIGHT PANEL: effects vs β ──
    const dtBase = model.dtProper;
    const dtMaxScale = 5;

    const axR = new Axes(
      c,
      { left: splitX + 22, top: margin.top, right: w - 12, bottom: margin.bottom },
      [0, betaMax],
      [0, dtBase * dtMaxScale],
    );
    axR.grid({
      xLabel: 'β = v/c',
      yLabel: `time dilation Δt (μs, Δt₀=${(dtBase * 1e6).toFixed(1)} μs)`,
      xTicks: [0, 0.25, 0.5, 0.75, 1],
      xFormat: v => v.toFixed(2),
      yFormat: v => (v * 1e6).toFixed(1),
    });

    // Δt_dilated = γ·Δt₀ curve
    const dtPts = [];
    for (let j = 0; j <= nPts; j++) {
      const b = (j / nPts) * betaMax;
      const g = 1 / Math.sqrt((1 - b) * (1 + b));
      dtPts.push([b, g * dtBase]);
    }
    const clippedDt = dtPts.filter(p => p[1] <= dtBase * dtMaxScale);
    axR.polyline(clippedDt, { color: theme.color('--accent2', '--accent'), width: 2.5 });

    // Current marker
    const dtCur = model.timeDilation();
    if (dtCur <= dtBase * dtMaxScale) {
      c.save();
      c.strokeStyle = theme.color('--signal');
      c.lineWidth = 1;
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(axR.x(beta), axR.box.top);
      c.lineTo(axR.x(beta), axR.box.bottom);
      c.stroke();
      c.setLineDash([]);
      c.restore();

      c.save();
      c.fillStyle = theme.color('--signal');
      c.beginPath();
      c.arc(axR.x(beta), axR.y(dtCur), 5, 0, 2 * Math.PI);
      c.fill();
      c.restore();
    }
  }
}
