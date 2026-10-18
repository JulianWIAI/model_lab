/**
 * MechanismDesignView -- revenue curves R_n(p) for different n.
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';
import { MechanismDesignModel } from './MechanismDesignModel.js';

const COLORS = ['--accent', '--signal', '--third', '--muted'];

export class MechanismDesignView {
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /** @param {import('./MechanismDesignModel.js').MechanismDesignModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const pad = { left: 48, top: 20, bottom: h - 36 };
    const splitX = Math.floor(w * 0.55);

    // ── LEFT: Revenue curves for n=1..5 ──────────────────────────────────
    const axesL = new Axes(
      c,
      { left: pad.left, top: pad.top, right: splitX - 12, bottom: pad.bottom },
      [0, 1], [0, 1],
    );
    axesL.grid({ xLabel: 'reserve p', yLabel: 'Revenue R(p)' });

    for (let n = 1; n <= 5; n++) {
      const curve = MechanismDesignModel.revenueCurve(n, 100);
      const pts = curve.map(d => [d.p, d.R]);
      const colorIdx = (n - 1) % COLORS.length;
      axesL.polyline(pts, {
        color: theme.color(COLORS[colorIdx]),
        width: n === model.n ? 2.5 : 1,
      });
    }

    // Mark reserve and optimal
    const rx = axesL.x(model.reserve);
    c.strokeStyle = theme.color('--signal');
    c.lineWidth = 1;
    c.setLineDash([4, 3]);
    c.beginPath();
    c.moveTo(rx, pad.top);
    c.lineTo(rx, pad.bottom);
    c.stroke();
    c.setLineDash([]);

    // ── RIGHT: virtual value and info ────────────────────────────────────
    const axesR = new Axes(
      c,
      { left: splitX + 20, top: pad.top, right: w - 12, bottom: pad.bottom },
      [0, 1], [-1, 1],
    );
    axesR.grid({ xLabel: 'v', yLabel: 'psi(v) = 2v-1' });

    // Virtual value line
    axesR.polyline([[0, -1], [1, 1]], { color: theme.color('--accent'), width: 2 });

    // Zero crossing at v=0.5
    const px = axesR.x(0.5), py = axesR.y(0);
    c.fillStyle = theme.color('--signal');
    c.beginPath();
    c.arc(px, py, 4, 0, 2 * Math.PI);
    c.fill();
    c.fillStyle = theme.color('--text');
    c.font = '10px monospace';
    c.fillText('p*=0.5', px + 6, py - 6);

    // Info
    c.fillStyle = theme.color('--text');
    c.font = '11px monospace';
    const R = MechanismDesignModel.revenue(model.reserve, model.n);
    c.fillText(
      `n=${model.n}  p=${model.reserve.toFixed(2)}  R=${R.toFixed(4)}`,
      pad.left + 4, pad.top + 14,
    );
  }
}
