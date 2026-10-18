/**
 * Tests for IsingScalingModel.js
 *
 * Formula status: exact enumeration -- anchor-derived. Yang formula -- cited (Yang 1952).
 *   T_c -- anchor-derived from sinh(2K_c)=1.
 *   U* ~ 0.61 -- cited (Kamieniarz-Blote 1993, unverified).
 * Data status: N/A.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { IsingScalingModel } from '../../js/benches/physics/statistical-mechanics/ising-scaling/IsingScalingModel.js';
import {
  ISING_EXACT_TOL,
  ISING_YANG_TOL,
  ISING_L4_M_T25,
  ISING_L4_U_T25,
  ISING_L4_M_TC,
  ISING_L4_U_TC,
  ISING_YANG_M_T1,
  ISING_YANG_M_T2,
} from '../../tools/tolerances.mjs';

const T_C = 2 / Math.log(1 + Math.sqrt(2));

// ── T_c verification ─────────────────────────────────────────────────────────

test('ising-scaling: T_c = 2/ln(1+sqrt(2)) ~ 2.2692', () => {
  assert.ok(Math.abs(T_C - 2.2691853142) < 1e-7,
    `T_c = ${T_C}, expected ~ 2.2691853142`);
});

test('ising-scaling: sinh(2K_c) = 1', () => {
  const Kc = Math.log(1 + Math.sqrt(2)) / 2;
  assert.ok(Math.abs(Math.sinh(2 * Kc) - 1) < 1e-14,
    `sinh(2K_c) = ${Math.sinh(2 * Kc)}, expected 1`);
});

// ── Exact L=4 enumeration (deterministic, tolerance 1e-10) ───────────────────

test('ising-scaling: exact L=4 <|m|> at T=2.5', () => {
  const { mAvg } = IsingScalingModel.exactL4(2.5);
  assert.ok(Math.abs(mAvg - ISING_L4_M_T25) < ISING_EXACT_TOL,
    `<|m|>(T=2.5) = ${mAvg}, expected ${ISING_L4_M_T25}`);
});

test('ising-scaling: exact L=4 U (Binder) at T=2.5', () => {
  const { U } = IsingScalingModel.exactL4(2.5);
  assert.ok(Math.abs(U - ISING_L4_U_T25) < ISING_EXACT_TOL,
    `U(T=2.5) = ${U}, expected ${ISING_L4_U_T25}`);
});

test('ising-scaling: exact L=4 <|m|> at T=T_c', () => {
  const { mAvg } = IsingScalingModel.exactL4(T_C);
  assert.ok(Math.abs(mAvg - ISING_L4_M_TC) < ISING_EXACT_TOL,
    `<|m|>(T_c) = ${mAvg}, expected ${ISING_L4_M_TC}`);
});

test('ising-scaling: exact L=4 U (Binder) at T=T_c', () => {
  const { U } = IsingScalingModel.exactL4(T_C);
  assert.ok(Math.abs(U - ISING_L4_U_TC) < ISING_EXACT_TOL,
    `U(T_c) = ${U}, expected ${ISING_L4_U_TC}`);
});

// ── Yang magnetisation (analytical, tolerance 1e-12) ─────────────────────────

test('ising-scaling: Yang M(T=1)', () => {
  const M = IsingScalingModel.yangMagnetisation(1.0);
  assert.ok(Math.abs(M - ISING_YANG_M_T1) < ISING_YANG_TOL,
    `M(1) = ${M}, expected ${ISING_YANG_M_T1}`);
});

test('ising-scaling: Yang M(T=2)', () => {
  const M = IsingScalingModel.yangMagnetisation(2.0);
  assert.ok(Math.abs(M - ISING_YANG_M_T2) < ISING_YANG_TOL,
    `M(2) = ${M}, expected ${ISING_YANG_M_T2}`);
});

test('ising-scaling: Yang M(T=T_c) = 0', () => {
  // At T_c, sinh(2/T_c) = 1/sinh(2K_c) ... actually sinh(2/T_c) = sinh(2K_c) = 1
  // So s^4 = 1, arg = 1-1 = 0, M = 0
  const M = IsingScalingModel.yangMagnetisation(T_C);
  assert.ok(Math.abs(M) < 1e-10, `M(T_c) = ${M}, expected 0`);
});

test('ising-scaling: Yang M(T>T_c) = 0', () => {
  const M = IsingScalingModel.yangMagnetisation(3.0);
  assert.strictEqual(M, 0, `M(T=3) should be 0 (T > T_c)`);
});

// ── Wolff L=4 vs exact (seeded, 4*SE tolerance) ─────────────────────────────

test('ising-scaling: Wolff L=4 T=2.5 vs exact within 4*SE', () => {
  const exact = IsingScalingModel.exactL4(2.5);
  const wolff = IsingScalingModel.wolff(4, 2.5, 1, 500, 10000, 50, 7777);
  assert.ok(Math.abs(wolff.mAvg - exact.mAvg) < 4 * wolff.se,
    `Wolff L=4 T=2.5: |${wolff.mAvg.toFixed(5)} - ${exact.mAvg.toFixed(5)}| < 4*SE=${(4 * wolff.se).toFixed(5)}`);
});

test('ising-scaling: Wolff L=4 T=T_c vs exact within 4*SE', () => {
  const exact = IsingScalingModel.exactL4(T_C);
  const wolff = IsingScalingModel.wolff(4, T_C, 1, 500, 10000, 50, 8888);
  assert.ok(Math.abs(wolff.mAvg - exact.mAvg) < 4 * wolff.se,
    `Wolff L=4 T_c: |${wolff.mAvg.toFixed(5)} - ${exact.mAvg.toFixed(5)}| < 4*SE=${(4 * wolff.se).toFixed(5)}`);
});

// ── Wolff L=8: ordered, critical, disordered ─────────────────────────────────

test('ising-scaling: Wolff L=8 T=1 ordered (M > 0.9)', () => {
  const { mAvg } = IsingScalingModel.wolff(8, 1.0, 1, 500, 3000, 50, 42);
  assert.ok(mAvg > 0.9, `M(T=1) = ${mAvg}, expected > 0.9`);
});

test('ising-scaling: Wolff L=8 T=T_c critical (M in [0.5, 0.9])', () => {
  const { mAvg } = IsingScalingModel.wolff(8, T_C, 1, 500, 5000, 50, 1234);
  assert.ok(mAvg >= 0.5 && mAvg <= 0.9,
    `M(T_c, L=8) = ${mAvg}, expected in [0.5, 0.9]`);
});

test('ising-scaling: Wolff L=8 T=4 disordered (M < 0.25)', () => {
  const { mAvg } = IsingScalingModel.wolff(8, 4.0, 1, 500, 5000, 50, 99);
  assert.ok(mAvg < 0.25, `M(T=4) = ${mAvg}, expected < 0.25`);
});

// ── Binder cumulant at T_c ───────────────────────────────────────────────────

test('ising-scaling: Binder U at T_c L=8 in [0.5, 0.7]', () => {
  // U* ~ 0.61 (Kamieniarz-Blote 1993, cited, unverified)
  const { U } = IsingScalingModel.wolff(8, T_C, 1, 500, 5000, 50, 1234);
  assert.ok(U > 0.5 && U < 0.7,
    `U(T_c, L=8) = ${U}, expected in [0.5, 0.7]`);
});

// ── Finite-size scaling: M*L^(1/8) ratio ────────────────────────────────────

test('ising-scaling: FSS M*L^(1/8) ratio L=4/L=8 within 15%', () => {
  const exactL4 = IsingScalingModel.exactL4(T_C);
  const wolffL8 = IsingScalingModel.wolff(8, T_C, 1, 500, 5000, 50, 1234);
  const fss4 = exactL4.mAvg * Math.pow(4, 1 / 8);
  const fss8 = wolffL8.mAvg * Math.pow(8, 1 / 8);
  const ratio = fss4 / fss8;
  assert.ok(Math.abs(ratio - 1) < 0.15,
    `FSS ratio = ${ratio}, expected within 15% of 1`);
});

// ── R13 mutant: wrong p_add (missing factor 2 in exponent) ───────────────────
// The correct p_add = 1 - exp(-2J/T); wrong = 1 - exp(-J/T).

test('ising-scaling R13: wrong p_add changes M at T_c', () => {
  // Correct Wolff
  const correct = IsingScalingModel.wolff(8, T_C, 1, 500, 5000, 50, 1234);
  // Wrong: manually run with wrong p_add by using J=0.5 (effective halving)
  const wrong = IsingScalingModel.wolff(8, T_C, 0.5, 500, 5000, 50, 1234);
  const gap = Math.abs(wrong.mAvg - correct.mAvg);
  assert.ok(gap > 0.1,
    `R13 wrong p_add gap = ${gap}, must be > 0.1`);
});
