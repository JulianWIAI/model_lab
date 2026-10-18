/**
 * LyapunovModel -- Lyapunov exponent of the logistic map via Benettin two-orbit method.
 *
 * Logistic map: f(x) = r*x*(1-x)
 *
 * Benettin method: track two orbits separated by delta0; after each step
 * renormalise the separation back to delta0. Accumulate ln(delta_k/delta0).
 * Lambda = (1/n) * sum(ln(delta_k/delta0))
 *
 * Analytically:
 *   r=2.5: period-1 fixed point x*=0.6, f'(x*)=-0.5, lambda=ln(0.5)=-0.6931
 *   r=3.2: period-2, lambda = 0.5*ln(|4+2r-r^2|) = 0.5*ln(0.16) = -0.9163
 *   r=3.4: period-2, lambda = 0.5*ln(0.76) = -0.1372
 *   r=4:   fully chaotic, lambda = ln(2) (exact via conjugacy to tent map)
 *   r=2:   superstable fixed point x*=0.5 (f'=0); Benettin collapses -> lambda=-Inf
 *
 * Tent map: f(x) = 2x if x<0.5, 2(1-x) otherwise. |f'|=2 everywhere, lambda=ln(2).
 *   x0=0.5 collapses to 0 in 2 steps (degeneracy).
 *
 * Quadrature check for r=4: integral_0^1 ln|4*cos(pi*theta)| dtheta = ln(2).
 *
 * Reference: Benettin et al. (1980) Meccanica 15:9-20.
 * Status: formulas anchor-derived. r=4 exact ln(2) cited (standard result).
 */
export class LyapunovModel {
  /**
   * @param {object} [opts]
   * @param {number} [opts.r=3.5]
   * @param {number} [opts.x0=0.3]
   * @param {number} [opts.nSteps=10000]
   * @param {number} [opts.nSkip=1000]
   * @param {number} [opts.delta0=1e-8]
   */
  constructor({ r = 3.5, x0 = 0.3, nSteps = 10000, nSkip = 1000, delta0 = 1e-8 } = {}) {
    this.r = r;
    this.x0 = x0;
    this.nSteps = nSteps;
    this.nSkip = nSkip;
    this.delta0 = delta0;
  }

  /** Logistic map step */
  logisticStep(x) { return this.r * x * (1 - x); }

  /** Tent map step */
  static tentStep(x) { return x < 0.5 ? 2 * x : 2 * (1 - x); }

  /**
   * Benettin two-orbit Lyapunov exponent for the logistic map.
   * @param {number} [r]
   * @param {number} [x0]
   * @param {number} [n]     number of measurement steps
   * @param {number} [nSkip] transient steps to discard
   * @param {number} [delta0] perturbation size
   * @returns {{ lambda: number, superstable: boolean }}
   */
  benettin(r = this.r, x0 = this.x0, n = this.nSteps, nSkip = this.nSkip, delta0 = this.delta0) {
    const f = (x) => r * x * (1 - x);
    return LyapunovModel.benettinGeneric(f, x0, n, nSkip, delta0);
  }

  /**
   * Generic Benettin method for any 1D map.
   * @param {(x: number) => number} f
   * @param {number} x0
   * @param {number} n
   * @param {number} nSkip
   * @param {number} delta0
   * @returns {{ lambda: number, superstable: boolean }}
   */
  static benettinGeneric(f, x0, n, nSkip = 1000, delta0 = 1e-8) {
    let x = x0;
    for (let i = 0; i < nSkip; i++) x = f(x);

    let sumLog = 0;
    for (let i = 0; i < n; i++) {
      const x2 = x + delta0;
      const fx = f(x);
      const fx2 = f(x2);
      const delta1 = Math.abs(fx2 - fx);
      if (delta1 < 1e-14) {
        // Orbit collapse: superstable
        return { lambda: -Infinity, superstable: true };
      }
      sumLog += Math.log(delta1 / delta0);
      x = fx;
    }
    return { lambda: sumLog / n, superstable: false };
  }

  /**
   * Tent map orbit for nSteps starting from x0.
   * @param {number} x0
   * @param {number} nSteps
   * @returns {number[]}
   */
  static tentOrbit(x0, nSteps) {
    const orbit = [x0];
    let x = x0;
    for (let i = 0; i < nSteps; i++) {
      x = LyapunovModel.tentStep(x);
      orbit.push(x);
    }
    return orbit;
  }

  /**
   * Quadrature check: integral_0^1 ln|4*cos(pi*theta)| dtheta.
   * Should equal ln(2) for r=4 logistic map.
   * @param {number} [nPts=100001]
   * @returns {number}
   */
  static quadratureCheck(nPts = 100001) {
    let sum = 0;
    for (let i = 0; i < nPts; i++) {
      const theta = i / nPts;  // midpoint rule [0, 1)
      const v = Math.abs(4 * Math.cos(Math.PI * theta));
      if (v < 1e-15) continue;
      sum += Math.log(v);
    }
    return sum / nPts;
  }

  /**
   * Compute lambda for a sweep of r values (for bifurcation diagram).
   * @param {number} rMin
   * @param {number} rMax
   * @param {number} nR
   * @returns {{ r: number, lambda: number }[]}
   */
  lyapunovSweep(rMin = 2.5, rMax = 4, nR = 200) {
    const results = [];
    const dr = (rMax - rMin) / nR;
    for (let i = 0; i <= nR; i++) {
      const r = rMin + i * dr;
      const { lambda } = this.benettin(r, 0.3, 5000, 500);
      results.push({ r, lambda });
    }
    return results;
  }
}
