/**
 * SIRModel — susceptible-infected-recovered epidemic model.
 *
 * Equations:
 *   dS/dt = −β·S·I
 *   dI/dt =  β·S·I − γ·I
 *   dR/dt =  γ·I
 *   S + I + R = 1 (conserved)
 *
 * Basic reproduction number: R₀ = β/γ
 * Herd-immunity threshold:   h* = 1 − 1/R₀
 * Effective Rt:              Rt = R₀·S
 *
 * Final-size relation (transcendental; solved numerically):
 *   r∞ = 1 − exp(−R₀·r∞)
 *   i.e. g(r) = r − 1 + exp(−R₀·r) = 0 on (ε, 1)
 *
 * References:
 *   Kermack & McKendrick (1927) Proc. Roy. Soc. A 115, 700–721.
 *   doi:10.1098/rspa.1927.0118
 */
import { Integrators } from '../../../../core/Integrators.js';
import { RootFinding } from '../../../../core/RootFinding.js';

export class SIRModel {
  constructor({ beta = 0.3, gamma = 0.1, I0 = 0.001 } = {}) {
    this.beta  = beta;
    this.gamma = gamma;
    this.I0    = I0;
    this.reset();
  }

  reset() {
    this._y = [1 - this.I0, this.I0, 0];
    this._t = 0;
    this._peakI = this.I0;
    this._history = [{ t: 0, S: this._y[0], I: this._y[1], R: this._y[2] }];
  }

  _deriv([S, I, R]) {
    const inf = this.beta * S * I;
    const rec = this.gamma * I;
    return [-inf, inf - rec, rec];
  }

  step(dt = 0.1) {
    this._y = Integrators.rk4((y) => this._deriv(y), this._y, this._t, dt);
    // keep in [0,1] and conserve sum
    this._y = this._y.map((v) => Math.max(0, v));
    const sum = this._y[0] + this._y[1] + this._y[2];
    if (sum > 0) this._y = this._y.map((v) => v / sum);
    this._t += dt;
    if (this._y[1] > this._peakI) this._peakI = this._y[1];
    this._history.push({ t: this._t, S: this._y[0], I: this._y[1], R: this._y[2] });
    if (this._history.length > 3000) this._history.shift();
  }

  get S() { return this._y[0]; }
  get I() { return this._y[1]; }
  get R() { return this._y[2]; }
  get t() { return this._t; }
  get peakI() { return this._peakI; }
  get history() { return this._history; }

  get R0() { return this.beta / this.gamma; }
  get Rt() { return this.R0 * this.S; }
  get herdThreshold() { return 1 - 1 / this.R0; }

  get finalSize() {
    const R0 = this.R0;
    if (R0 <= 1) return 0;
    // g(r) = r - 1 + exp(-R0 * r) = 0; root in (epsilon, 1-epsilon)
    // For large R0, exp(-R0 * r) → 0 for moderate r, so root ≈ 1.
    // g(0+) = -1 + 1 = 0 (trivial root at 0, excluded by starting above 0)
    // g(small) < 0 (since exp(-R0*small) ≈ 1 - R0*small, so g ≈ small - 1 + 1 - R0*small = small*(1-R0) < 0 when R0>1)
    // g(1-) > 0 (since exp(-R0*(1-eps)) ≈ 0 for large R0, so g ≈ 1 - eps - 1 = -eps)
    // Actually g approaches 0 from below as r → 1 for large R0.
    // The non-trivial root exists when g changes sign. For large R0, root is very close to 1.
    // Use a safer bracket: start from 1/(R0) to avoid the trivial root near 0,
    // and use 1 - 1e-15 as the upper bound.
    const lo = 1 / (R0 + 1); // safely above 0, g(lo) < 0
    const hi = 1 - 1e-15;
    const g = (r) => r - 1 + Math.exp(-R0 * r);
    // Check that bracket is valid
    const glo = g(lo);
    const ghi = g(hi);
    if (glo * ghi > 0) {
      // For very large R0, final size → 1
      return ghi > 0 ? hi : (Math.abs(ghi) < Math.abs(glo) ? hi : lo);
    }
    return RootFinding.brent(g, lo, hi, 1e-9);
  }
}
