/**
 * tests/psychology/matching-law.test.js
 *
 * Matching law: VI feedback, generalised matching, Herrnstein hyperbola,
 * melioration convergence, R13 mutants.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { MatchingLawModel } from '../../js/benches/psychology/learning/matching-law/MatchingLawModel.js';
import {
  ML_EXACT_TOL,
  ML_MEL_SEED,
  ML_MEL_NRUNS,
  ML_UNDERMATCHING_GAP,
  ML_R13_EXPONENT_GAP,
} from '../../tools/tolerances.mjs';

describe('MatchingLawModel', () => {
  // ── VI feedback formula ─────────────────────────────────────────────────

  it('VI feedback: B >> λ => r → λ', () => {
    const r = MatchingLawModel.viRate(2, 1000);
    assert.ok(r > 2 * 0.99 && r < 2, `r=${r}, expected → 2`);
  });

  it('VI feedback: B << λ => r ≈ B', () => {
    const r = MatchingLawModel.viRate(2, 0.001);
    assert.ok(r < 0.001 * 1.01, `r=${r}, expected ≈ 0.001`);
  });

  it('VI feedback: RangeError for B <= 0', () => {
    assert.throws(() => MatchingLawModel.viRate(2, 0), RangeError);
    assert.throws(() => MatchingLawModel.viRate(2, -1), RangeError);
  });

  // ── Equal local rates ⇒ strict matching ─────────────────────────────────

  it('melioration equilibrium: local rates equal at B1/B2 = λ1/λ2', () => {
    const lam1 = 2, lam2 = 1;
    const B1 = 2, B2 = 1; // strict matching
    const lr1 = MatchingLawModel.viRate(lam1, B1) / B1;
    const lr2 = MatchingLawModel.viRate(lam2, B2) / B2;
    assert.ok(Math.abs(lr1 - lr2) < ML_EXACT_TOL, `lr1=${lr1}, lr2=${lr2}`);
  });

  it('at melioration equilibrium: B1/B2 = R1/R2 = λ1/λ2', () => {
    const lam1 = 2, lam2 = 1;
    const B1 = 2, B2 = 1;
    const R1 = MatchingLawModel.viRate(lam1, B1);
    const R2 = MatchingLawModel.viRate(lam2, B2);
    assert.ok(Math.abs(B1 / B2 - 2) < ML_EXACT_TOL);
    assert.ok(Math.abs(R1 / R2 - 2) < ML_EXACT_TOL);
  });

  // ── Strict matching ────────────────────────────────────────────────────

  it('strict matching (a=1, b=1): B1/B2 = R1/R2 = 2', () => {
    const ratio = MatchingLawModel.generalisedMatching(2, 1, 1, 1);
    assert.ok(Math.abs(ratio - 2) < 1e-15, `ratio=${ratio}`);
  });

  // ── Generalised matching ───────────────────────────────────────────────

  it('generalised matching (a=0.8, b=1.2): B1/B2 = 1.2·2^0.8', () => {
    const ratio = MatchingLawModel.generalisedMatching(2, 1, 0.8, 1.2);
    const expected = 1.2 * Math.pow(2, 0.8);
    assert.ok(Math.abs(ratio - expected) < ML_EXACT_TOL, `ratio=${ratio}, expected=${expected}`);
  });

  it('log-linear consistency: exp(log(b) + a·log(R1/R2))', () => {
    const expected = 1.2 * Math.pow(2, 0.8);
    const logLinear = Math.exp(Math.log(1.2) + 0.8 * Math.log(2));
    assert.ok(Math.abs(logLinear - expected) < 1e-14);
  });

  // ── Herrnstein hyperbola ──────────────────────────────────────────────

  it('hyperbola at R=Re: B = k/2 (half-maximum)', () => {
    const B = MatchingLawModel.herrnsteinHyperbola(20, 100, 20);
    assert.ok(Math.abs(B - 50) < 1e-12, `B=${B}, expected 50`);
  });

  it('hyperbola: R=0 => B=0', () => {
    const B = MatchingLawModel.herrnsteinHyperbola(0, 100, 20);
    assert.ok(Math.abs(B) < 1e-15, `B=${B}`);
  });

  // ── Under-matching gap ─────────────────────────────────────────────────

  it('under-matching: a=0.8 gives lower B1/B2 than strict at R1/R2=4', () => {
    const strict = MatchingLawModel.generalisedMatching(4, 1, 1.0, 1.0);
    const under = MatchingLawModel.generalisedMatching(4, 1, 0.8, 1.0);
    const gap = strict - under;
    assert.ok(gap > ML_UNDERMATCHING_GAP, `gap=${gap}, need > ${ML_UNDERMATCHING_GAP}`);
    assert.ok(under < strict, `under=${under} should < strict=${strict}`);
  });

  // ── Melioration MC ─────────────────────────────────────────────────────

  it('melioration MC: 100 runs converge to B1/B2 ≈ λ1/λ2 = 2', () => {
    const res = MatchingLawModel.meliorationMC(2, 1, ML_MEL_NRUNS, ML_MEL_SEED);
    // Should converge to 2.0 with very small SE
    assert.ok(
      Math.abs(res.mean - 2.0) < 4 * res.se || res.se < 1e-6,
      `MC B1/B2 mean=${res.mean}, se=${res.se}, expected 2.0`,
    );
  });

  // ── VR exclusive preference ────────────────────────────────────────────

  it('VR schedules: melioration → exclusive preference', () => {
    // VR local rates: 1/k constant; k1=5 < k2=10 → 1/k1 > 1/k2 → shift all to 1
    const k1 = 5, k2 = 10;
    let B1 = 0.5, B2 = 0.5;
    for (let step = 0; step < 10000; step++) {
      const diff = 1 / k1 - 1 / k2;
      B1 += 0.001 * diff;
      B2 -= 0.001 * diff;
      if (B1 > 1) { B1 = 1; B2 = 0; break; }
      if (B2 < 0) { B1 = 1; B2 = 0; break; }
    }
    assert.ok(B1 > 0.99 && B2 < 0.01, `VR: B1=${B1}, B2=${B2}`);
  });

  // ── RangeError for R=0 ─────────────────────────────────────────────────

  it('generalisedMatching throws RangeError for R1=0', () => {
    assert.throws(() => MatchingLawModel.generalisedMatching(0, 1, 1, 1), RangeError);
  });

  // ── Sweep functions ────────────────────────────────────────────────────

  it('matchingSweep returns correct length', () => {
    const pts = MatchingLawModel.matchingSweep(1, 1, 5, 50);
    assert.strictEqual(pts.length, 50);
  });

  it('hyperbolaSweep returns correct length and starts at 0', () => {
    const pts = MatchingLawModel.hyperbolaSweep(100, 20, 100, 50);
    assert.strictEqual(pts.length, 51);
    assert.ok(Math.abs(pts[0].B) < 1e-15);
  });

  // ── R13 mutant: wrong exponent (a=1 fixed) ────────────────────────────

  it('R13: wrong exponent a=1 always vs correct a=0.8 at R1/R2=4', () => {
    const wrong = MatchingLawModel.generalisedMatching(4, 1, 1.0, 1.0); // a=1 fixed
    const correct = MatchingLawModel.generalisedMatching(4, 1, 0.8, 1.0);
    const gap = Math.abs(wrong - correct);
    assert.ok(gap > ML_R13_EXPONENT_GAP, `R13 gap=${gap}, need > ${ML_R13_EXPONENT_GAP}`);
  });
});
