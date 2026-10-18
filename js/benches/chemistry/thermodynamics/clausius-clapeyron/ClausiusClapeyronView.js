/**
 * ClausiusClapeyronView -- P vs T curve with boiling point marker.
 */
import { Axes } from '../../../../core/Axes.js';
import { theme } from '../../../../core/Theme.js';

export class ClausiusClapeyronView {
  constructor(canvasView) {
    this.canvasView = canvasView;
  }

  /** @param {import('./ClausiusClapeyronModel.js').ClausiusClapeyronModel} model */
  draw(model) {
    const cv = this.canvasView;
    const c = cv.begin();
    const { width: w, height: h } = cv;

    c.fillStyle = theme.color('--surface');
    c.fillRect(0, 0, w, h);

    const pad = { left: 56, top: 20, bottom: h - 36 };
    const splitX = Math.floor(w * 0.55);

    // ── LEFT: P vs T ─────────────────────────────────────────────────────
    const data = model.pressureCurve(300, 400, 200);
    const Pmax = Math.max(...data.map(d => d.P));
    const axesL = new Axes(
      c,
      { left: pad.left, top: pad.top, right: splitX - 12, bottom: pad.bottom },
      [300, 400], [0, Pmax * 1.1],
    );
    axesL.grid({ xLabel: 'T (K)', yLabel: 'P (Pa)' });

    const pts = data.map(d => [d.T, d.P]);
    axesL.polyline(pts, { color: theme.color('--accent'), width: 2 });

    // Mark boiling point
    const bpX = axesL.x(model.T_b);
    const bpY = axesL.y(model.P0);
    c.fillStyle = theme.color('--signal');
    c.beginPath();
    c.arc(bpX, bpY, 4, 0, 2 * Math.PI);
    c.fill();
    c.fillStyle = theme.color('--text');
    c.font = '10px monospace';
    c.fillText(`T_b=${model.T_b} K`, bpX + 6, bpY - 6);

    // ── RIGHT: dP/dT info ────────────────────────────────────────────────
    const axesR = new Axes(
      c,
      { left: splitX + 20, top: pad.top, right: w - 12, bottom: pad.bottom },
      [300, 400], [0, 6000],
    );
    axesR.grid({ xLabel: 'T (K)', yLabel: 'dP/dT (Pa/K)' });

    // Plot dP/dT curve
    const slopePts = [];
    for (let T = 300; T <= 400; T += 1) {
      const P = model.pressure(T);
      slopePts.push([T, model.dPdT(T, P)]);
    }
    axesR.polyline(slopePts, { color: theme.color('--third'), width: 1.5 });

    // Info overlay
    c.fillStyle = theme.color('--text');
    c.font = '11px monospace';
    const slope = model.dPdT(model.T_b, model.P0);
    c.fillText(
      `DH=${model.DH} J/mol  dP/dT(T_b)=${slope.toFixed(1)} Pa/K`,
      pad.left + 4, pad.top + 14,
    );
  }
}
