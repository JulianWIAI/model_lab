/**
 * tests/psychology/bayesian-cognitive.test.js
 *
 * Bayesian causal inference — MVN formula, reviewer formula,
 * precision weighting, quadrature checks, R13 mutants.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { BayesCognitiveModel } from '../../js/benches/psychology/learning/bayesian-cognitive/BayesCognitiveModel.js';
import {
  BC_MVN_TOL,
  BC_QUAD_TOL,
  BC_REVIEWER_APPROX,
  BC_R13_PRIOR_GAP,
  BC_R13_FUSION_GAP,
} from '../../tools/tolerances.mjs';

describe('BayesCognitiveModel', () => {
  // ── Reviewer formula ────────────────────────────────────────────────────

  it('reviewer formula: σ=1, σs=100, x1=x2=0, pCommon=0.5 => P ≈ 0.9860', () => {
    const P = BayesCognitiveModel.reviewerFormula(1, 100);
    assert.ok(
      Math.abs(P - BC_REVIEWER_APPROX) < 0.001,
      `reviewer P=${P}, expected ≈${BC_REVIEWER_APPROX}`,
    );
  });

  // ── MVN formula matches reviewer formula ────────────────────────────────

  it('MVN formula at (0,0) matches reviewer formula within 1e-12', () => {
    const Pmvn = BayesCognitiveModel.pCommonPosterior(0, 0, 1, 1, 0.5, 100);
    const Prev = BayesCognitiveModel.reviewerFormula(1, 100);
    assert.ok(
      Math.abs(Pmvn - Prev) < 1e-12,
      `MVN=${Pmvn}, reviewer=${Prev}`,
    );
  });

  // ── Quadrature verification ─────────────────────────────────────────────

  it('quadrature matches MVN formula at (0,0) within BC_QUAD_TOL', () => {
    const sigma = 1, sigmaS = 100, pCommon = 0.5;
    const Pmvn = BayesCognitiveModel.pCommonPosterior(0, 0, sigma, sigma, pCommon, sigmaS);

    // Trapezoidal quadrature: ∫ N(x1;s,σ²)N(x2;s,σ²)N(s;0,σs²) ds
    const N = 10000, sLo = -500, sHi = 500;
    const ds = (sHi - sLo) / N;
    let Lc1 = 0;
    for (let k = 0; k <= N; k++) {
      const s = sLo + k * ds;
      const w = (k === 0 || k === N) ? 0.5 : 1.0;
      const ig = BayesCognitiveModel.gaussPDF(0, s, sigma * sigma) *
                 BayesCognitiveModel.gaussPDF(0, s, sigma * sigma) *
                 BayesCognitiveModel.gaussPDF(s, 0, sigmaS * sigmaS);
      Lc1 += w * ig * ds;
    }
    const Lc0 = BayesCognitiveModel.gaussPDF(0, 0, sigma * sigma + sigmaS * sigmaS) *
                BayesCognitiveModel.gaussPDF(0, 0, sigma * sigma + sigmaS * sigmaS);
    const Pquad = pCommon * Lc1 / (pCommon * Lc1 + (1 - pCommon) * Lc0);

    assert.ok(
      Math.abs(Pquad - Pmvn) < BC_QUAD_TOL,
      `quad=${Pquad}, MVN=${Pmvn}, diff=${Math.abs(Pquad - Pmvn)}`,
    );
  });

  // ── Non-symmetric quadrature check ──────────────────────────────────────

  it('MVN matches quadrature at (2,3) within BC_QUAD_TOL', () => {
    const Pmvn = BayesCognitiveModel.pCommonPosterior(2, 3, 1, 1, 0.5, 100);

    const N = 10000, sLo = -500, sHi = 500;
    const ds = (sHi - sLo) / N;
    let Lc1 = 0;
    for (let k = 0; k <= N; k++) {
      const s = sLo + k * ds;
      const w = (k === 0 || k === N) ? 0.5 : 1.0;
      const ig = BayesCognitiveModel.gaussPDF(2, s, 1) *
                 BayesCognitiveModel.gaussPDF(3, s, 1) *
                 BayesCognitiveModel.gaussPDF(s, 0, 10000);
      Lc1 += w * ig * ds;
    }
    const Lc0 = BayesCognitiveModel.gaussPDF(2, 0, 1 + 10000) *
                BayesCognitiveModel.gaussPDF(3, 0, 1 + 10000);
    const Pquad = 0.5 * Lc1 / (0.5 * Lc1 + 0.5 * Lc0);

    assert.ok(
      Math.abs(Pquad - Pmvn) < BC_QUAD_TOL,
      `non-symmetric: quad=${Pquad}, MVN=${Pmvn}`,
    );
  });

  // ── Far cues: P → 0 ────────────────────────────────────────────────────

  it('far cues (x1=0, x2=10): P(C=1) < 0.01', () => {
    const P = BayesCognitiveModel.pCommonPosterior(0, 10, 1, 1, 0.5, 100);
    assert.ok(P < 0.01, `P=${P} should be < 0.01`);
  });

  // ── σs → ∞: P → 1 ─────────────────────────────────────────────────────

  it('flat prior (σs → ∞): P(C=1) → 1', () => {
    const P = BayesCognitiveModel.pCommonPosterior(0, 0, 1, 1, 0.5, 1e6);
    assert.ok(P > 0.99, `P=${P} should be > 0.99`);
  });

  // ── Asymptotic: 1-P ≈ √2·σ/σs for large σs ───────────────────────────

  it('asymptotic: 1-P ≈ √2·σ/σs for σs=200', () => {
    const P = BayesCognitiveModel.reviewerFormula(1, 200);
    const approx = Math.SQRT2 / 200;
    const oneMinusP = 1 - P;
    assert.ok(
      Math.abs(oneMinusP - approx) / approx < 0.05,
      `1-P=${oneMinusP}, approx=${approx}`,
    );
  });

  // ── Fused estimate: precision weighting ────────────────────────────────

  it('fused estimate at x1=x2=0 is 0', () => {
    const s = BayesCognitiveModel.fusedEstimate(0, 0, 1, 1, 100);
    assert.ok(Math.abs(s) < 1e-15, `s=${s}`);
  });

  it('fused estimate: precision weighting with σ1=1, σ2=3, x1=0, x2=5', () => {
    // ŝ = (0/1 + 5/9) / (1/1 + 1/9 + 1/10000) = (5/9) / (10/9 + 1e-4)
    // ≈ 0.5 (prior term negligible)
    const s = BayesCognitiveModel.fusedEstimate(0, 5, 1, 3, 100);
    const expected = (0 + 5 / 9) / (1 + 1 / 9 + 1 / 10000);
    assert.ok(
      Math.abs(s - expected) < BC_MVN_TOL,
      `fused=${s}, expected=${expected}`,
    );
  });

  // ── Separate estimate ──────────────────────────────────────────────────

  it('separate estimate: ŝ_1(x1=2, σ=1, σs=100)', () => {
    const s = BayesCognitiveModel.separateEstimate(2, 1, 100);
    const expected = 2 * 10000 / (1 + 10000);
    assert.ok(
      Math.abs(s - expected) < BC_MVN_TOL,
      `sep=${s}, expected=${expected}`,
    );
  });

  // ── Separation sweep ──────────────────────────────────────────────────

  it('separationSweep returns correct length and monotone decreasing', () => {
    const sweep = BayesCognitiveModel.separationSweep(1, 100, 0.5, 10, 50);
    assert.strictEqual(sweep.length, 51);
    // P should decrease as separation increases
    for (let i = 1; i < sweep.length; i++) {
      assert.ok(sweep[i].P <= sweep[i - 1].P + 1e-12,
        `not monotone at i=${i}: P[${i}]=${sweep[i].P} > P[${i-1}]=${sweep[i-1].P}`);
    }
  });

  // ── R13 mutant: omit prior precision from fused estimate ───────────────

  it('R13: omitting prior precision in fused estimate produces detectable gap', () => {
    // Correct: (2/1 + 3/1) / (1/1 + 1/1 + 1/10000) = 5 / 2.0001 ≈ 2.49987
    // Wrong (omits prior): (2 + 3) / 2 = 2.5
    const correct = BayesCognitiveModel.fusedEstimate(2, 3, 1, 1, 100);
    const wrong = (2 + 3) / 2; // equal weight, no prior
    const gap = Math.abs(correct - wrong);
    assert.ok(gap > BC_R13_PRIOR_GAP,
      `R13 prior gap = ${gap}, need > ${BC_R13_PRIOR_GAP}`);
  });

  // ── R13 mutant: equal-weight fusion instead of precision weighting ─────

  it('R13: equal-weight fusion (σ1=1, σ2=3) produces large gap', () => {
    // Correct: (0/1 + 5/9) / (1 + 1/9 + 1/10000) ≈ 0.5
    // Wrong: (0 + 5) / 2 = 2.5
    const correct = BayesCognitiveModel.fusedEstimate(0, 5, 1, 3, 100);
    const wrong = (0 + 5) / 2;
    const gap = Math.abs(correct - wrong);
    assert.ok(gap > BC_R13_FUSION_GAP,
      `R13 fusion gap = ${gap}, need > ${BC_R13_FUSION_GAP}`);
  });
});
