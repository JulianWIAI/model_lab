/**
 * tests/economics/mechanism-design.test.js
 *
 * Myerson optimal auction — revenue formulas, Bulow-Klemperer,
 * first-price MC, and R13 mutants.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { MechanismDesignModel } from '../../js/benches/economics/game-theory/mechanism-design/MechanismDesignModel.js';
import {
  MD_EXACT_TOL,
  MD_MC_NTRIALS,
  MD_MC_SEED,
  MD_MC_RESERVE_SEED,
  MD_SD_REL_TOL,
  MD_BK_GAP,
  MD_R13_VV_GAP,
} from '../../tools/tolerances.mjs';

describe('MechanismDesignModel', () => {
  // ── Deterministic revenue formulas ──────────────────────────────────────

  it('R_1(0) = 0', () => {
    assert.ok(
      Math.abs(MechanismDesignModel.revenue(0, 1) - 0) < MD_EXACT_TOL,
      `got ${MechanismDesignModel.revenue(0, 1)}`,
    );
  });

  it('R_1(1/2) = 1/4', () => {
    assert.ok(
      Math.abs(MechanismDesignModel.revenue(0.5, 1) - 0.25) < MD_EXACT_TOL,
      `got ${MechanismDesignModel.revenue(0.5, 1)}`,
    );
  });

  it('R_2(0) = 1/3', () => {
    assert.ok(
      Math.abs(MechanismDesignModel.revenue(0, 2) - 1 / 3) < MD_EXACT_TOL,
      `got ${MechanismDesignModel.revenue(0, 2)}`,
    );
  });

  it('R_2(1/2) = 5/12', () => {
    assert.ok(
      Math.abs(MechanismDesignModel.revenue(0.5, 2) - 5 / 12) < MD_EXACT_TOL,
      `got ${MechanismDesignModel.revenue(0.5, 2)}`,
    );
  });

  it('R_3(0) = 1/2', () => {
    assert.ok(
      Math.abs(MechanismDesignModel.revenue(0, 3) - 0.5) < MD_EXACT_TOL,
      `got ${MechanismDesignModel.revenue(0, 3)}`,
    );
  });

  it('R_5(1/2) = 43/64 = 0.671875', () => {
    assert.ok(
      Math.abs(MechanismDesignModel.revenue(0.5, 5) - 43 / 64) < MD_EXACT_TOL,
      `got ${MechanismDesignModel.revenue(0.5, 5)}`,
    );
  });

  // ── Virtual value ───────────────────────────────────────────────────────

  it('psi(0) = -1, psi(0.5) = 0, psi(1) = 1', () => {
    assert.ok(Math.abs(MechanismDesignModel.virtualValue(0) - (-1)) < 1e-15);
    assert.ok(Math.abs(MechanismDesignModel.virtualValue(0.5) - 0) < 1e-15);
    assert.ok(Math.abs(MechanismDesignModel.virtualValue(1) - 1) < 1e-15);
  });

  // ── Bulow-Klemperer ─────────────────────────────────────────────────────

  it('Bulow-Klemperer: R_3(0) > R_2(1/2)', () => {
    const R30 = MechanismDesignModel.revenue(0, 3);
    const R2half = MechanismDesignModel.revenue(0.5, 2);
    const gap = R30 - R2half;
    assert.ok(gap > MD_BK_GAP, `BK gap = ${gap}, need > ${MD_BK_GAP}`);
  });

  // ── Optimal reserve p* = 1/2 ───────────────────────────────────────────

  it('optimal reserve p* = 1/2 for n=2 (numerical check)', () => {
    // Revenue is maximised at p*=1/2 — check R(0.5) > R(0.49) and R(0.5) > R(0.51)
    const Ropt = MechanismDesignModel.revenue(0.5, 2);
    const Rlo = MechanismDesignModel.revenue(0.49, 2);
    const Rhi = MechanismDesignModel.revenue(0.51, 2);
    assert.ok(Ropt > Rlo, `R(0.5)=${Ropt} should > R(0.49)=${Rlo}`);
    assert.ok(Ropt > Rhi, `R(0.5)=${Ropt} should > R(0.51)=${Rhi}`);
  });

  // ── Revenue curve ───────────────────────────────────────────────────────

  it('revenueCurve returns correct length and endpoints', () => {
    const curve = MechanismDesignModel.revenueCurve(2, 100);
    assert.strictEqual(curve.length, 101);
    assert.ok(Math.abs(curve[0].p - 0) < 1e-15);
    assert.ok(Math.abs(curve[100].p - 1) < 1e-15);
    assert.ok(Math.abs(curve[0].R - 1 / 3) < MD_EXACT_TOL);
  });

  // ── First-price MC (no reserve) ────────────────────────────────────────

  it('firstPriceMC: n=2, mean ~ 1/3 within 4*SE', () => {
    const res = MechanismDesignModel.firstPriceMC(2, MD_MC_NTRIALS, MD_MC_SEED);
    // Exact expected revenue = (n-1)/(n+1) = 1/3
    const expected = 1 / 3;
    const tol = 4 * res.se;
    assert.ok(
      Math.abs(res.mean - expected) < tol,
      `MC mean=${res.mean}, expected ${expected}, tol=${tol}`,
    );
  });

  it('firstPriceMC: SD ~ sqrt(Var) within 10%', () => {
    const res = MechanismDesignModel.firstPriceMC(2, MD_MC_NTRIALS, MD_MC_SEED);
    // For n=2 first-price, max bid = max(v1/2, v2/2).
    // E[max(v1,v2)] = 2/3, so E[max bid] = 1/3.
    // E[max(v1,v2)^2] = 1/2, so E[max bid^2] = 1/8.
    // Var = 1/8 - 1/9 = 1/72. SD = 1/sqrt(72) ≈ 0.1179.
    const exactSD = 1 / Math.sqrt(72);
    assert.ok(
      Math.abs(res.sd - exactSD) / exactSD < MD_SD_REL_TOL,
      `MC SD=${res.sd}, expected ~${exactSD}`,
    );
  });

  // ── First-price MC with reserve ────────────────────────────────────────

  it('firstPriceReserveMC: n=2, p*=0.5, mean ~ 5/12 within 4*SE', () => {
    const res = MechanismDesignModel.firstPriceReserveMC(
      2, 0.5, MD_MC_NTRIALS, MD_MC_RESERVE_SEED,
    );
    const expected = 5 / 12;
    const tol = 4 * res.se;
    assert.ok(
      Math.abs(res.mean - expected) < tol,
      `MC mean=${res.mean}, expected ${expected}, tol=${tol}`,
    );
  });

  // ── R13 mutant: wrong virtual value ────────────────────────────────────

  it('R13: wrong virtual value psi(v)=v-1 produces detectable revenue gap', () => {
    // Correct: psi(v) = 2v - 1 => p* = 1/2 => R_2(1/2) = 5/12
    // Wrong:   psi(v) = v - 1 => p* = 1 => R_2(1) = 0 (seller refuses all bids)
    // If wrong reserve is used: gap = 5/12 - 0 = 5/12
    // More realistically, wrong psi = v - 1 => optimal p = 1, which zeroes out revenue.
    // We test the gap from the wrong reserve derived from the wrong virtual value.
    const correctPstar = 0.5; // psi(v)=2v-1 => 2p*-1=0 => p*=0.5
    const wrongPstar = 1.0;   // psi(v)=v-1 => p*-1=0 => p*=1
    const Rcorrect = MechanismDesignModel.revenue(correctPstar, 2);
    const Rwrong = MechanismDesignModel.revenue(wrongPstar, 2);
    const gap = Rcorrect - Rwrong;
    assert.ok(
      gap > MD_R13_VV_GAP,
      `R13 gap = ${gap}, need > ${MD_R13_VV_GAP}`,
    );
  });

  it('R13: wrong sign in revenue formula produces detectable error', () => {
    // Correct: R(p,n) = n * [2(1 - p^{n+1})/(n+1) - (1 - p^n)/n]
    // Wrong:   R(p,n) = n * [2(1 - p^{n+1})/(n+1) + (1 - p^n)/n]  (plus instead of minus)
    const p = 0.5, n = 2;
    const correct = MechanismDesignModel.revenue(p, n);
    const term1 = 2 * (1 - Math.pow(p, n + 1)) / (n + 1);
    const term2 = (1 - Math.pow(p, n)) / n;
    const wrong = n * (term1 + term2); // wrong sign
    const gap = Math.abs(correct - wrong);
    // gap = n * 2 * term2 = 2 * 2 * (1 - 0.25)/2 = 2 * 0.75 = 1.5
    assert.ok(gap > 0.5, `R13 sign gap = ${gap}, need > 0.5`);
  });
});
