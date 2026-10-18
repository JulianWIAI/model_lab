/**
 * BayesCognitiveModel -- Bayesian causal inference in multisensory perception.
 *
 * Two cues x1, x2 with noise σ1, σ2. Prior on common source s ~ N(0, σs²).
 * P(C=1) = p_common (prior probability of common cause).
 *
 * Model 1 (C=1): (x1,x2) ~ MVN(0, [[σ1²+σs², σs²],[σs², σ2²+σs²]])
 * Model 0 (C=0): x1 ~ N(0, σ1²+σs²), x2 ~ N(0, σ2²+σs²) independent
 *
 * P(C=1|x1,x2) = p·L1 / (p·L1 + (1-p)·L0)
 *
 * Fused estimate (C=1): ŝ = Σ(xi/σi²) / Σ(1/σi² + 1/σs²)
 *   (precision-weighted mean including prior)
 *
 * Separate estimate (C=0): ŝ_i = xi·σs² / (σi² + σs²)
 *   (each cue regressed toward prior independently)
 *
 * Model-averaged: E[s|x1,x2] = P(C=1)·ŝ(C=1) + (1-P(C=1))·ŝ_1(C=0)
 *   (for cue 1; analogous for cue 2)
 *
 * Reference: Körding KP, Beierholm U, Ma WJ, Quartz S, Tenenbaum JB, Shams L (2007).
 * "Causal inference in multisensory perception." PLOS ONE 2(9):e943.
 * Status: MVN formula -- anchor-derived. Reviewer formula -- anchor-derived.
 *         Precision weighting -- textbook. Cited (Körding et al. 2007), not fetched.
 */

export class BayesCognitiveModel {
  /**
   * @param {object} [opts]
   * @param {number} [opts.sigma1=1]    cue 1 noise SD
   * @param {number} [opts.sigma2=1]    cue 2 noise SD
   * @param {number} [opts.sigmaS=100]  prior SD on source location
   * @param {number} [opts.pCommon=0.5] prior P(common cause)
   * @param {number} [opts.x1=0]        cue 1 observation
   * @param {number} [opts.x2=0]        cue 2 observation
   */
  constructor({ sigma1 = 1, sigma2 = 1, sigmaS = 100, pCommon = 0.5, x1 = 0, x2 = 0 } = {}) {
    this.sigma1 = sigma1;
    this.sigma2 = sigma2;
    this.sigmaS = sigmaS;
    this.pCommon = pCommon;
    this.x1 = x1;
    this.x2 = x2;
  }

  /** Gaussian PDF */
  static gaussPDF(x, mu, sigma2) {
    return Math.exp(-((x - mu) ** 2) / (2 * sigma2)) / Math.sqrt(2 * Math.PI * sigma2);
  }

  /**
   * P(C=1|x1, x2) via exact MVN formula.
   * @param {number} x1
   * @param {number} x2
   * @param {number} sigma1
   * @param {number} sigma2
   * @param {number} pCommon
   * @param {number} sigmaS
   * @returns {number}
   */
  static pCommonPosterior(x1, x2, sigma1, sigma2, pCommon, sigmaS) {
    const s1sq = sigma1 * sigma1;
    const s2sq = sigma2 * sigma2;
    const sssq = sigmaS * sigmaS;
    const a = s1sq + sssq;
    const b = sssq;
    const d = s2sq + sssq;
    const det = a * d - b * b;
    const Lc1 = Math.exp(-(d * x1 * x1 - 2 * b * x1 * x2 + a * x2 * x2) / (2 * det)) /
                (2 * Math.PI * Math.sqrt(det));
    const Lc0 = BayesCognitiveModel.gaussPDF(x1, 0, s1sq + sssq) *
                BayesCognitiveModel.gaussPDF(x2, 0, s2sq + sssq);
    return pCommon * Lc1 / (pCommon * Lc1 + (1 - pCommon) * Lc0);
  }

  /**
   * Reviewer closed-form for equal σ, x1=x2=0, pCommon=0.5:
   * P = r/(1+r) where r = (σ²+σs²)/√(σ⁴+2σ²σs²)
   */
  static reviewerFormula(sigma, sigmaS) {
    const s2 = sigma * sigma;
    const ss2 = sigmaS * sigmaS;
    const r = (s2 + ss2) / Math.sqrt(s2 * s2 + 2 * s2 * ss2);
    return r / (1 + r);
  }

  /**
   * Precision-weighted fused estimate (C=1).
   * ŝ = Σ(xi/σi²) / (1/σ1² + 1/σ2² + 1/σs²)
   */
  static fusedEstimate(x1, x2, sigma1, sigma2, sigmaS) {
    const prec1 = 1 / (sigma1 * sigma1);
    const prec2 = 1 / (sigma2 * sigma2);
    const precS = 1 / (sigmaS * sigmaS);
    return (x1 * prec1 + x2 * prec2) / (prec1 + prec2 + precS);
  }

  /**
   * Separate estimate (C=0): ŝ_i = xi·σs²/(σi²+σs²)
   */
  static separateEstimate(xi, sigmaI, sigmaS) {
    const ss2 = sigmaS * sigmaS;
    return xi * ss2 / (sigmaI * sigmaI + ss2);
  }

  /**
   * Model-averaged estimate for cue 1.
   */
  static modelAveraged(x1, x2, sigma1, sigma2, pCommon, sigmaS) {
    const P = BayesCognitiveModel.pCommonPosterior(x1, x2, sigma1, sigma2, pCommon, sigmaS);
    const sFused = BayesCognitiveModel.fusedEstimate(x1, x2, sigma1, sigma2, sigmaS);
    const sSep = BayesCognitiveModel.separateEstimate(x1, sigma1, sigmaS);
    return P * sFused + (1 - P) * sSep;
  }

  /**
   * P(C=1) sweep over cue separation |x1-x2| for fixed σ, σs, pCommon.
   * @param {number} sigma
   * @param {number} sigmaS
   * @param {number} pCommon
   * @param {number} maxSep  max separation
   * @param {number} nPts
   * @returns {{ sep: number, P: number }[]}
   */
  static separationSweep(sigma, sigmaS, pCommon, maxSep = 10, nPts = 100) {
    const pts = [];
    for (let i = 0; i <= nPts; i++) {
      const sep = i * maxSep / nPts;
      const P = BayesCognitiveModel.pCommonPosterior(0, sep, sigma, sigma, pCommon, sigmaS);
      pts.push({ sep, P });
    }
    return pts;
  }

  /** Compute current state */
  compute() {
    const P = BayesCognitiveModel.pCommonPosterior(
      this.x1, this.x2, this.sigma1, this.sigma2, this.pCommon, this.sigmaS,
    );
    const sFused = BayesCognitiveModel.fusedEstimate(
      this.x1, this.x2, this.sigma1, this.sigma2, this.sigmaS,
    );
    const sSep1 = BayesCognitiveModel.separateEstimate(this.x1, this.sigma1, this.sigmaS);
    const sAvg = BayesCognitiveModel.modelAveraged(
      this.x1, this.x2, this.sigma1, this.sigma2, this.pCommon, this.sigmaS,
    );
    return { P, sFused, sSep1, sAvg };
  }
}
