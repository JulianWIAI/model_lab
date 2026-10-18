/**
 * IsingScalingView -- Yang magnetisation curve with finite-size scaling overlay.
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';

export class IsingScalingView {
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /**
   * @param {import('./IsingScalingModel.js').IsingScalingModel} model
   * @param {{ yangPts?: [number, number][], wolffM?: number, wolffSE?: number }} extra
   */
  draw(model, extra = {}) {
    const cv = this.canvasView;
    const c = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const pad = { left: 48, top: 20, bottom: h - 36 };
    const splitX = Math.floor(w * 0.55);

    // ── LEFT: Yang M(T) curve ────────────────────────────────────────────
    const axesL = new Axes(
      c,
      { left: pad.left, top: pad.top, right: splitX - 12, bottom: pad.bottom },
      [0, 4], [0, 1],
    );
    axesL.grid({ xLabel: 'T', yLabel: 'M (Yang, L=inf)' });

    // Yang curve
    if (extra.yangPts && extra.yangPts.length > 1) {
      axesL.polyline(extra.yangPts, { color: theme.color('--accent'), width: 2 });
    }

    // T_c vertical line
    const tcX = axesL.x(model.Tc);
    c.strokeStyle = theme.color('--signal');
    c.lineWidth = 1;
    c.setLineDash([4, 3]);
    c.beginPath();
    c.moveTo(tcX, pad.top);
    c.lineTo(tcX, pad.bottom);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = theme.color('--text');
    c.font = '10px monospace';
    c.fillText('T_c', tcX + 2, pad.top + 12);

    // Current T marker
    const tx = axesL.x(model.T);
    c.strokeStyle = theme.color('--third');
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(tx, pad.top);
    c.lineTo(tx, pad.bottom);
    c.stroke();

    // ── RIGHT: Wolff readout ─────────────────────────────────────────────
    const axesR = new Axes(
      c,
      { left: splitX + 20, top: pad.top, right: w - 12, bottom: pad.bottom },
      [0, 1], [0, 1],
    );
    axesR.grid({ xLabel: '', yLabel: '<|m|>' });

    // Show Wolff M bar
    if (extra.wolffM !== undefined) {
      const barW = w - splitX - 44;
      const barH = 20;
      const barY = (pad.top + pad.bottom) / 2 - barH / 2;
      c.strokeStyle = theme.color('--muted');
      c.strokeRect(splitX + 24, barY, barW, barH);
      c.fillStyle = theme.color('--signal');
      c.fillRect(splitX + 24, barY, barW * Math.min(extra.wolffM, 1), barH);

      c.fillStyle = theme.color('--text');
      c.font = '11px monospace';
      c.fillText(`<|m|> = ${extra.wolffM.toFixed(4)}`, splitX + 24, barY - 6);
      if (extra.wolffSE !== undefined) {
        c.fillText(`SE = ${extra.wolffSE.toFixed(5)}`, splitX + 24, barY + barH + 14);
      }
    }

    // Info
    c.fillStyle = theme.color('--text');
    c.font = '11px monospace';
    c.fillText(`L=${model.L}  T=${model.T.toFixed(3)}  T_c=${model.Tc.toFixed(4)}`, pad.left + 4, pad.top + 14);
  }
}
