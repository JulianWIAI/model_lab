/**
 * CoalescenceView — plot of E[T_MRCA] and SD(T_MRCA) vs n, plus θ display.
 *
 * Left panel: E[T_MRCA] = 4·Ne·(1−1/n) as a curve with current n marked.
 * Right panel: SD(T_MRCA) curve (square root of sum of squared E[T_k]).
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';
import {
  expectedTMRCA,
  sdTMRCA,
} from './CoalescenceModel.js';

export class CoalescenceView {
  /** @param {import('../../../../core/CanvasView.js').CanvasView} canvasView */
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /** @param {import('./CoalescenceModel.js').CoalescenceModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c  = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const mid    = Math.floor(w / 2) - 4;
    const margin = { top: 18, bottom: h - 38 };

    // Build curves for n = 2..50
    const nMax = 50;
    const eTpts = [], sdTpts = [];
    let maxE = 1, maxSD = 1;
    for (let ni = 2; ni <= nMax; ni++) {
      const e  = expectedTMRCA(ni, model.Ne);
      const sd = sdTMRCA(ni, model.Ne);
      eTpts.push([ni, e]);
      sdTpts.push([ni, sd]);
      maxE  = Math.max(maxE, e);
      maxSD = Math.max(maxSD, sd);
    }

    // Left: E[T_MRCA] vs n
    const axL = new Axes(
      c,
      { left: 52, top: margin.top, right: mid - 8, bottom: margin.bottom },
      [2, nMax],
      [0, maxE * 1.08],
    );
    axL.grid({
      xLabel: 'sample size n',
      yLabel: 'E[T_MRCA] (gen)',
      xTicks: [2, 10, 20, 30, 40, 50],
      xFormat: v => v.toFixed(0),
      yFormat: v => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v.toFixed(0),
    });
    axL.polyline(eTpts, { color: theme.color('--signal'), width: 2.5 });
    // Mark current n
    const eN = expectedTMRCA(model.n, model.Ne);
    c.save();
    c.fillStyle = theme.color('--signal');
    c.beginPath();
    c.arc(axL.x(model.n), axL.y(eN), 5, 0, 2 * Math.PI);
    c.fill();
    c.restore();

    // Legend left
    c.save();
    c.font = '11px sans-serif';
    c.fillStyle = theme.color('--signal');
    c.fillText('E[T_MRCA] = 4·Ne·(1−1/n)', 60, margin.top + 14);
    c.restore();

    // Right: SD(T_MRCA) vs n
    const axR = new Axes(
      c,
      { left: mid + 52, top: margin.top, right: w - 12, bottom: margin.bottom },
      [2, nMax],
      [0, maxSD * 1.08],
    );
    axR.grid({
      xLabel: 'sample size n',
      yLabel: 'SD(T_MRCA) (gen)',
      xTicks: [2, 10, 20, 30, 40, 50],
      xFormat: v => v.toFixed(0),
      yFormat: v => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v.toFixed(0),
    });
    axR.polyline(sdTpts, { color: theme.color('--accent'), width: 2.5 });
    // Mark current n
    const sdN = sdTMRCA(model.n, model.Ne);
    c.save();
    c.fillStyle = theme.color('--accent');
    c.beginPath();
    c.arc(axR.x(model.n), axR.y(sdN), 5, 0, 2 * Math.PI);
    c.fill();
    c.restore();

    // Legend right
    c.save();
    c.font = '11px sans-serif';
    c.fillStyle = theme.color('--accent');
    c.fillText('SD(T_MRCA) = √(Σ E[T_k]²)', mid + 60, margin.top + 14);
    c.restore();
  }
}
