/**
 * MatchingLawModel -- Herrnstein's matching law and melioration.
 *
 * Strict matching: B1/B2 = R1/R2
 * Generalised matching: B1/B2 = b·(R1/R2)^a
 *   a < 1: under-matching; a > 1: over-matching; b ≠ 1: bias
 *
 * VI feedback: r = λB/(λ+B)
 *   λ = programmed rate; B = behaviour rate; r = obtained reinforcement rate.
 *   B >> λ: r → λ (saturates); B << λ: r ≈ B (every response reinforced).
 *
 * Melioration: organism shifts behaviour toward alternative with higher
 * local reinforcement rate (r_i/B_i). Equilibrium: local rates equal.
 * With VI schedules: equal local rates ⇒ strict matching B1/B2 = λ1/λ2.
 *
 * Herrnstein's hyperbola: B = k·R/(R+Re)
 *   k = asymptotic rate; Re = extraneous reinforcement.
 *   At R = Re: B = k/2 (half-maximum, NOT inflection -- hyperbola has no inflection).
 *
 * VR schedules: local rate = 1/k (constant per response).
 * Melioration with VR → exclusive preference for better schedule.
 *
 * Reference: de Villiers PA, Herrnstein RJ (1976). Toward a law of response
 * strength. Psychol Bull 83(6):1131-1153. Cited, not fetched.
 * Status: all formulas -- anchor-derived. Melioration MC -- anchor-verified.
 */

// mulberry32 seeded PRNG
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class MatchingLawModel {
  /**
   * @param {object} [opts]
   * @param {number} [opts.lambda1=2]  VI schedule rate 1
   * @param {number} [opts.lambda2=1]  VI schedule rate 2
   * @param {number} [opts.a=1]        sensitivity exponent
   * @param {number} [opts.b=1]        bias parameter
   * @param {number} [opts.k=100]      Herrnstein hyperbola k
   * @param {number} [opts.Re=20]      extraneous reinforcement
   */
  constructor({ lambda1 = 2, lambda2 = 1, a = 1, b = 1, k = 100, Re = 20 } = {}) {
    this.lambda1 = lambda1;
    this.lambda2 = lambda2;
    this.a = a;
    this.b = b;
    this.k = k;
    this.Re = Re;
  }

  /**
   * VI feedback: r = λB/(λ+B).
   * @param {number} lambda  programmed rate
   * @param {number} B       behaviour rate
   * @returns {number}
   */
  static viRate(lambda, B) {
    if (B <= 0) throw new RangeError(`B must be > 0; got ${B}`);
    if (lambda <= 0) throw new RangeError(`lambda must be > 0; got ${lambda}`);
    return lambda * B / (lambda + B);
  }

  /**
   * Generalised matching: B1/B2 = b·(R1/R2)^a.
   * @param {number} R1
   * @param {number} R2
   * @param {number} a  sensitivity
   * @param {number} b  bias
   * @returns {number}  B1/B2
   */
  static generalisedMatching(R1, R2, a, b) {
    if (R1 <= 0 || R2 <= 0) throw new RangeError(`R must be > 0; got R1=${R1}, R2=${R2}`);
    if (a <= 0) throw new RangeError(`a must be > 0; got ${a}`);
    if (b <= 0) throw new RangeError(`b must be > 0; got ${b}`);
    return b * Math.pow(R1 / R2, a);
  }

  /**
   * Herrnstein's hyperbola: B = k·R/(R+Re).
   * @param {number} R
   * @param {number} k
   * @param {number} Re
   * @returns {number}
   */
  static herrnsteinHyperbola(R, k, Re) {
    if (R + Re <= 0) throw new RangeError(`R + Re must be > 0`);
    return k * R / (R + Re);
  }

  /**
   * Melioration simulation: VI concurrent schedules.
   * Returns convergence trajectory of B1/(B1+B2).
   * @param {number} lambda1
   * @param {number} lambda2
   * @param {number} totalB   total behaviour rate (B1+B2)
   * @param {number} nSteps
   * @param {number} alpha    learning rate
   * @param {number} initB1Frac  initial B1/(B1+B2)
   * @returns {{ frac: number[], finalRatio: number }}
   */
  static meliorationSim(lambda1, lambda2, totalB, nSteps, alpha, initB1Frac) {
    let B1 = initB1Frac * totalB;
    let B2 = totalB - B1;
    const frac = [B1 / totalB];
    for (let step = 0; step < nSteps; step++) {
      const lr1 = MatchingLawModel.viRate(lambda1, Math.max(B1, 1e-10)) / Math.max(B1, 1e-10);
      const lr2 = MatchingLawModel.viRate(lambda2, Math.max(B2, 1e-10)) / Math.max(B2, 1e-10);
      const diff = lr1 - lr2;
      B1 = Math.min(totalB - 1e-10, Math.max(1e-10, B1 + alpha * diff));
      B2 = totalB - B1;
      if (step % 100 === 0) frac.push(B1 / totalB);
    }
    return { frac, finalRatio: B1 / B2 };
  }

  /**
   * MC melioration: multiple random initial conditions.
   * @param {number} lambda1
   * @param {number} lambda2
   * @param {number} nRuns
   * @param {number} seed
   * @returns {{ mean: number, se: number }}
   */
  static meliorationMC(lambda1, lambda2, nRuns, seed) {
    const rng = mulberry32(seed);
    const ratios = [];
    for (let run = 0; run < nRuns; run++) {
      const initFrac = 0.3 + 0.4 * rng();
      const result = MatchingLawModel.meliorationSim(lambda1, lambda2, 1, 50000, 0.001, initFrac);
      ratios.push(result.finalRatio);
    }
    const mean = ratios.reduce((a, b) => a + b, 0) / nRuns;
    const variance = ratios.reduce((a, b) => a + (b - mean) ** 2, 0) / (nRuns - 1);
    const se = Math.sqrt(variance / nRuns);
    return { mean, se };
  }

  /**
   * Generalised matching sweep: B1/B2 vs R1/R2 for given a, b.
   * @param {number} a
   * @param {number} b
   * @param {number} maxRatio
   * @param {number} nPts
   * @returns {{ ratio: number, B: number }[]}
   */
  static matchingSweep(a, b, maxRatio = 5, nPts = 100) {
    const pts = [];
    for (let i = 1; i <= nPts; i++) {
      const ratio = i * maxRatio / nPts;
      pts.push({ ratio, B: MatchingLawModel.generalisedMatching(ratio, 1, a, b) });
    }
    return pts;
  }

  /**
   * Herrnstein hyperbola sweep: B vs R for given k, Re.
   * @param {number} k
   * @param {number} Re
   * @param {number} maxR
   * @param {number} nPts
   * @returns {{ R: number, B: number }[]}
   */
  static hyperbolaSweep(k, Re, maxR = 100, nPts = 100) {
    const pts = [];
    for (let i = 0; i <= nPts; i++) {
      const R = i * maxR / nPts;
      pts.push({ R, B: MatchingLawModel.herrnsteinHyperbola(R, k, Re) });
    }
    return pts;
  }
}
