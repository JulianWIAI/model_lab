/**
 * NetworkEffectsModel — adoption tipping-point dynamics via ODE.
 *
 * Convention (a) — marginal benefit of joining = v₁·(n−1):
 *   dx/dt = x·(1−x)·[v₁·(x·N − 1) − c]
 *   x* = (c/v₁ + 1) / N               [tipping point, exact]
 *
 * Alternative convention (b) — marginal benefit = v₁·n:
 *   x* = c / (v₁·N)
 *
 * This bench uses convention (a).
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

  /** Advance one RK4 step (no clamping). */
  step() {
    const f = (y) => this.f(y);
    const k1 = f(this.x);
    const k2 = f(this.x + k1 * this.dt / 2);
    const k3 = f(this.x + k2 * this.dt / 2);
    const k4 = f(this.x + k3 * this.dt);
    this.x += (this.dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    this.t += this.dt;
    return this.x;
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
