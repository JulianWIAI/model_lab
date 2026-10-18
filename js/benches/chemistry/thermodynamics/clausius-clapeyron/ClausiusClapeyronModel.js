/**
 * ClausiusClapeyronModel -- vapour pressure via Clausius-Clapeyron equation.
 *
 * dP/dT = DH_vap * P / (R * T^2)
 * Integrated: ln(P2/P1) = -DH/R * (1/T2 - 1/T1)
 *
 * Constants:
 *   R = N_A * k_B = 6.02214076e23 * 1.380649e-23 = 8.31446261815324 J/(mol*K)
 *       (exact by 2019 SI redefinition)
 *   Rounded: R = 8.314462618 J/(mol*K) (CODATA 2018, rounded to 9 sig figs)
 *   DH_vap(water, 100 C) = 40660 J/mol -- CITED NOT FETCHED, UNVERIFIED (NIST WebBook)
 *   T_b = 373.15 K at P0 = 101325 Pa -- normal boiling point
 *   ITS-90: T_b = 373.124 K (0.026 K lower; footnote only)
 *
 * Reference: Clausius (1850), Clapeyron (1834).
 * Status: CC equation -- anchor-derived. R = N_A*k_B -- identity (exact).
 *   DH_vap -- from NIST (UNVERIFIED). T_b -- steam tables (unverified).
 */

/** N_A (exact 2019 SI) */
const N_A = 6.02214076e23;
/** k_B (exact 2019 SI) */
const K_B = 1.380649e-23;
/** R = N_A * k_B (computed from exact SI values) */
const R_COMPUTED = N_A * K_B;
/** R rounded to 9 significant figures (CODATA 2018) */
export const R_GAS = 8.314462618;

export class ClausiusClapeyronModel {
  /**
   * @param {object} [opts]
   * @param {number} [opts.DH=40660]   enthalpy of vaporisation (J/mol) -- UNVERIFIED
   * @param {number} [opts.T_b=373.15] normal boiling point (K)
   * @param {number} [opts.P0=101325]  standard pressure (Pa)
   */
  constructor({ DH = 40660, T_b = 373.15, P0 = 101325 } = {}) {
    this.DH = DH;
    this.T_b = T_b;
    this.P0 = P0;
  }

  /** dP/dT at given T, P */
  dPdT(T, P) {
    return this.DH * P / (R_GAS * T * T);
  }

  /**
   * Closed-form pressure at temperature T.
   * ln(P/P0) = -DH/R * (1/T - 1/T_b)
   * @param {number} T
   * @returns {number} pressure in Pa
   */
  pressure(T) {
    return this.P0 * Math.exp(-this.DH / R_GAS * (1 / T - 1 / this.T_b));
  }

  /**
   * Pressure from arbitrary reference point.
   * @param {number} T
   * @param {number} T_ref
   * @param {number} P_ref
   * @returns {number}
   */
  pressureFrom(T, T_ref, P_ref) {
    return P_ref * Math.exp(-this.DH / R_GAS * (1 / T - 1 / T_ref));
  }

  /**
   * RK4 integration of dP/dT = DH*P/(R*T^2).
   * @param {number} T0    start temperature
   * @param {number} P0    start pressure
   * @param {number} h     step size (K, negative for cooling)
   * @param {number} steps number of steps
   * @returns {number} pressure at T0 + steps*h
   */
  rk4Integrate(T0, P0, h, steps) {
    let T = T0, P = P0;
    const DH = this.DH;
    const f = (Ti, Pi) => DH * Pi / (R_GAS * Ti * Ti);
    for (let i = 0; i < steps; i++) {
      const k1 = h * f(T, P);
      const k2 = h * f(T + h / 2, P + k1 / 2);
      const k3 = h * f(T + h / 2, P + k2 / 2);
      const k4 = h * f(T + h, P + k3);
      P += (k1 + 2 * k2 + 2 * k3 + k4) / 6;
      T += h;
    }
    return P;
  }

  /**
   * Find boiling point via bisection: T where pressure(T) = P_target.
   * Non-circular: uses T_ref, P_ref as reference (not T_b, P0).
   * @param {number} P_target  target pressure
   * @param {number} T_ref     reference temperature
   * @param {number} P_ref     reference pressure
   * @returns {number}
   */
  findBoilingPoint(P_target, T_ref, P_ref) {
    let lo = 200, hi = 500;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      const P_mid = this.pressureFrom(mid, T_ref, P_ref);
      if (P_mid < P_target) lo = mid; else hi = mid;
      if (hi - lo < 1e-10) break;
    }
    return (lo + hi) / 2;
  }

  /**
   * Generate P vs T data for plotting.
   * @param {number} Tmin
   * @param {number} Tmax
   * @param {number} nPts
   * @returns {{ T: number, P: number }[]}
   */
  pressureCurve(Tmin = 300, Tmax = 400, nPts = 200) {
    const pts = [];
    const dT = (Tmax - Tmin) / nPts;
    for (let i = 0; i <= nPts; i++) {
      const T = Tmin + i * dT;
      pts.push({ T, P: this.pressure(T) });
    }
    return pts;
  }

  /** Static: verify R = N_A * k_B */
  static verifyR() {
    return { R_computed: R_COMPUTED, R_stored: R_GAS, diff: Math.abs(R_COMPUTED - R_GAS) };
  }
}
