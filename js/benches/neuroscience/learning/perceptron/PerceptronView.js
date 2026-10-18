/**
 * PerceptronView — 2D scatter plot with decision boundary.
 * Only renders when data is 2D.
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';

export class PerceptronView {
  /** @param {import('../../../../core/CanvasView.js').CanvasView} canvasView */
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /**
   * @param {import('./PerceptronModel.js').PerceptronModel} model
   * @param {number[][]} data
   * @param {number[]}   labels
   */
  draw(model, data, labels) {
    const cv = this.canvasView;
    const c  = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    if (!data || data[0].length !== 2) {
      c.fillStyle = theme.color('--text-secondary', '--accent');
      c.font = '14px sans-serif';
      c.fillText('2D data required for visualisation', 20, 40);
      return;
    }

    const margin = { left: 52, top: 18, right: w - 12, bottom: h - 38 };

    // Data range
    const xs = data.map(pt => pt[0]);
    const ys = data.map(pt => pt[1]);
    const xRange = [Math.min(...xs) - 0.5, Math.max(...xs) + 0.5];
    const yRange = [Math.min(...ys) - 0.5, Math.max(...ys) + 0.5];

    const ax = new Axes(c, { left: margin.left, top: margin.top, right: margin.right, bottom: margin.bottom }, xRange, yRange);
    ax.grid({ xLabel: 'x₁', yLabel: 'x₂', xFormat: v => v.toFixed(0), yFormat: v => v.toFixed(0) });

    // Decision boundary: w[0]*x1 + w[1]*x2 + w[2] = 0 → x2 = -(w[0]*x1 + w[2])/w[1]
    if (model.w && Math.abs(model.w[1]) > 1e-12) {
      const [w0, w1, w2] = model.w;
      const x1a = xRange[0], x1b = xRange[1];
      const x2a = -(w0 * x1a + w2) / w1;
      const x2b = -(w0 * x1b + w2) / w1;
      c.save();
      c.strokeStyle = theme.color('--accent');
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(ax.x(x1a), ax.y(x2a));
      c.lineTo(ax.x(x1b), ax.y(x2b));
      c.stroke();
      c.restore();
    }

    // Data points: class +1 = signal colour, class -1 = third colour
    for (let i = 0; i < data.length; i++) {
      const px = ax.x(data[i][0]), py = ax.y(data[i][1]);
      c.save();
      c.fillStyle = labels[i] === 1 ? theme.color('--signal') : theme.color('--third');
      c.strokeStyle = theme.color('--surface');
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(px, py, 6, 0, 2 * Math.PI);
      c.fill();
      c.stroke();
      c.restore();
    }
  }
}
