/**
 * SpecialRelativityModel — kinematics and dynamics of special relativity.
 *
 * Formulas (Einstein 1905):
 *   γ = 1 / √((1−β)(1+β))     [stable near β=1; |β| < 1 strictly]
 *   Δt_dilated = γ · Δt_proper
 *   L = L₀ / γ
 *   p = m₀ · γ · v
 *   KE = β²γ²/(γ+1) · m₀c₀²  [numerically stable; equals (γ−1)m₀c₀² algebraically]
 *   E_total = γ · m₀ · c₀²
 *   u′ = (u − v) / (1 − u·v/c₀²)   [relativistic velocity addition]
 *
 * Physical constants (js/data/constants.js, CODATA 2018):
 *   c₀ = 299 792 458 m/s (exact, SI definition)
 *   Muon τ₀ = 2.1969811×10⁻⁶ s (PDG 2022, cited not fetched)
 *
 * Science limits (before numerical limits):
 *   1. Flat spacetime only: no gravity, no curved geometry (GR excluded).
 *   2. Point particles: no spin, no internal structure.
 *   3. Inertial frames only: no accelerating or rotating reference frames.
 *   4. Classical fields: quantum effects (pair production, etc.) not modeled.
 */

// c₀ = 299792458 m/s — exact by SI definition
const C0 = 299_792_458;

/**
 * Lorentz factor γ = 1/√((1−β)(1+β)).
 * Uses the stable form to avoid catastrophic cancellation near β=1.
 * @param {number} beta  velocity fraction v/c₀ ∈ (−1, 1)
 * @returns {number}
 * @throws {RangeError} if |β| ≥ 1
 */
export function lorentzFactor(beta) {
  if (Math.abs(beta) >= 1) throw new RangeError(`|β| must be < 1; got ${beta}`);
  return 1 / Math.sqrt((1 - beta) * (1 + beta));
}

/**
 * Relativistic velocity addition: u′ = (u − v) / (1 − u·v/c₀²).
 * When u = ±c₀, returns ±c₀ exactly (algebraic identity).
 * @param {number} u  velocity of object in lab frame (m/s)
 * @param {number} v  velocity of moving frame (m/s)
 * @returns {number}  velocity in moving frame (m/s)
 */
export function velocityAddition(u, v) {
  return (u - v) / (1 - u * v / (C0 * C0));
}

export class SpecialRelativityModel {
  /**
   * @param {{
   *   beta?: number,
   *   beta_u?: number,
   *   beta_v?: number,
   *   m0?: number,
   *   dtProper?: number,
   *   L0?: number,
   * }} params
   */
  constructor({
    beta    = 0.6,
    beta_u  = 0.9,
    beta_v  = 0.5,
    m0      = 9.109_383_7015e-31,  // electron mass, kg
    dtProper = 1e-6,               // s
    L0      = 1.0,                 // m
  } = {}) {
    this.beta     = beta;
    this.beta_u   = beta_u;
    this.beta_v   = beta_v;
    this.m0       = m0;
    this.dtProper = dtProper;
    this.L0       = L0;
    if (m0 <= 0) throw new RangeError(`m₀ must be > 0; got ${m0}`);
    if (dtProper < 0) throw new RangeError(`Δt_proper must be ≥ 0; got ${dtProper}`);
    if (L0 <= 0) throw new RangeError(`L₀ must be > 0; got ${L0}`);
  }

  /** Lorentz factor for primary β. */
  gamma() { return lorentzFactor(this.beta); }

  /** Speed of light constant (m/s). */
  get c0() { return C0; }

  /** Time-dilated interval (s). */
  timeDilation() { return this.gamma() * this.dtProper; }

  /** Length-contracted length (m). */
  lengthContraction() { return this.L0 / this.gamma(); }

  /** Relativistic momentum (kg·m/s). */
  momentum() {
    const v = this.beta * C0;
    return this.m0 * this.gamma() * v;
  }

  /**
   * Kinetic energy (J) — numerically stable form.
   * KE = β²γ²/(γ+1) · m₀c₀²  (equivalent to (γ−1)m₀c₀² but stable near β=0)
   */
  kineticEnergy() {
    const g = this.gamma();
    return this.m0 * C0 * C0 * (this.beta * this.beta * g * g) / (g + 1);
  }

  /** Total energy (J): E_total = γ · m₀c₀². */
  totalEnergy() { return this.gamma() * this.m0 * C0 * C0; }

  /** Rapidity φ = atanh(β). */
  rapidity() { return Math.atanh(this.beta); }

  /**
   * Relativistic velocity addition (m/s).
   * u is beta_u·c₀ in the lab frame; v is beta_v·c₀ (frame velocity).
   */
  velocityAddition() {
    return velocityAddition(this.beta_u * C0, this.beta_v * C0);
  }

  /** Result of velocity addition as a fraction of c₀. */
  velocityAdditionBeta() {
    return this.velocityAddition() / C0;
  }

  /**
   * Muon cosmic-ray demonstration.
   * @param {number} tauRest  muon rest lifetime (s); default PDG 2022 value
   * @returns {{ gamma: number, tauLab: number }} dilated lifetime in lab frame
   */
  muonDemonstration(tauRest = 2.1969811e-6) {
    const g = this.gamma();
    return { gamma: g, tauLab: g * tauRest };
  }
}
