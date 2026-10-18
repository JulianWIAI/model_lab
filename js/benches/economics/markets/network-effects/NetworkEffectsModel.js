/**
 * NetworkEffectsModel — adoption tipping-point dynamics via ODE.
 *
 * Convention (a) — marginal benefit of joining = v₁·(n−1):
 *   dx/dt = x·(1−x)·[v₁·(x·N − 1) − c]
 *   x* = (c/v₁ + 1) / N               [tipping point, exact]
 *   Note: for xN < 1 (less than one full other user), marginal benefit is negative.
 *   This models the contact term x(1−x) = fraction of connections between
 *   adopters and non-adopters.
 *
 * Alternative convention (b) — marginal benefit = v₁·n:
 *   x* = c / (v₁·N)
 *
 * Difference: x*(a) − x*(b) = 1/N (exact algebraic identity).
 *
 * This bench uses convention (a).
 *
 * Derive-it Step 2: dx/dt = x·(1−x)·[v₁(xN−1) − c].
 *   The x(1−x) contact term is the fraction of connections between
 *   adopters and non-adopters (mean-field network).
 *
 * Science limits (apply before numerical limits):
 *   - Homogeneous users: all users identical (no heterogeneity in value or cost).
 *   - Instantaneous adoption: no adjustment costs or delays.
 *   - No saturation or churn: adoption rates symmetric in both directions.
 *
 * References (cited, not fetched):
 *   - Metcalfe, B. (2013). "Metcalfe's Law after 40 Years of Ethernet." IEEE Computer 46(12):26–31.
 *   - Reed, D. P. (2001). "The Law of the Pack." Harvard Business Review 79(2):23–24.
 *
 * Integration: RK4, no clamping (ODE dynamics keep x∈[0,1] near tipping).
 *
 * Value laws:
 *   Sarnoff:   V(n) = n;            marginal = 1
 *   Metcalfe:  V(n) = v₁·n(n-1)/2; marginal = v₁·(n-1)   [= convention (a)]
 *   Reed:      V(n) = 2^n − n − 1;  marginal = 2^(n-1) − 1
 *
 * Domain:
 *   N > 0, v₁ > 0, c ≥ 0, n_Reed ≤ 1023 (2^1024 = Infinity)
 */

export class NetworkEffectsModel {
  /**
   * @param {{
   *   N?:  number,
   *   v1?: number,
   *   c?:  number,
   *   x0?: number,
   *   dt?: number,
   * }} params
   */
  constructor({
    N  = 100,
    v1 = 0.05,
    c  = 2,
    x0 = 0.5,
    dt = 0.01,
  } = {}) {
    if (N <= 0)  throw new RangeError(`N must be > 0; got ${N}`);
    if (v1 <= 0) throw new RangeError(`v₁ must be > 0; got ${v1}`);
    if (c < 0)   throw new RangeError(`c must be ≥ 0; got ${c}`);
    this.N  = N;
    this.v1 = v1;
    this.c  = c;
    this.x  = x0;
    this.dt = dt;
    this.t  = 0;
  }

  /** Tipping point x* = (c/v₁ + 1)/N. */
  tippingPoint() {
    return (this.c / this.v1 + 1) / this.N;
  }

  /** ODE RHS: f(x) = x(1−x)[v₁(xN−1) − c]. */
  f(x) {
    return x * (1 - x) * (this.v1 * (x * this.N - 1) - this.c);
  }

  /** Analytic derivative f′(x*) = x*(1−x*)·v₁·N (> 0 → unstable). */
  fPrimeAtStar() {
    const xs = this.tippingPoint();
    return xs * (1 - xs) * this.v1 * this.N;
  }

  /**
   * Advance one RK4 step (no clamping).
   * @param {number} [x_override]  optional x value to start from (must be in [0,1])
   * @param {number} [dt_override] optional dt override
   * @throws {RangeError} if current x (or x_override) is outside [0,1]
   */
  step(x_override, dt_override) {
    const x0 = (x_override !== undefined) ? x_override : this.x;
    const dt = (dt_override !== undefined) ? dt_override : this.dt;
    if (x0 < 0 || x0 > 1) throw new RangeError(`x must be in [0,1]; got ${x0}`);
    const f = (y) => this.f(y);
    const k1 = f(x0);
    const k2 = f(x0 + k1 * dt / 2);
    const k3 = f(x0 + k2 * dt / 2);
    const k4 = f(x0 + k3 * dt);
    if (x_override === undefined) {
      this.x += (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      this.t += dt;
      return this.x;
    } else {
      return x_override + (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    }
  }

  /** Run n steps and return trajectory [{t, x}]. */
  run(nSteps) {
    const traj = [{ t: this.t, x: this.x }];
    for (let i = 0; i < nSteps; i++) {
      this.step();
      traj.push({ t: this.t, x: this.x });
    }
    return traj;
  }

  /** Reset to initial condition. */
  reset(x0) { this.x = x0; this.t = 0; }

  /**
   * Metcalfe marginal benefit for n adopters: v₁·(n−1).
   * @param {number} n
   */
  static metcalfeMarginal(v1, n) { return v1 * (n - 1); }

  /**
   * Reed marginal benefit for n adopters: 2^(n−1) − 1.
   * @throws {RangeError} if n ≥ 1024 (overflow)
   */
  static reedMarginal(n) {
    if (n >= 1024) throw new RangeError(`Reed n must be < 1024 to avoid Infinity; got ${n}`);
    return Math.pow(2, n - 1) - 1;
  }
}
