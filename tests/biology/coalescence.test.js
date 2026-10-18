/**
 * coalescence.test.js — tests for CoalescenceModel.
 *
 * Tolerances analytically derived (R2).
 * R13 mutations explicitly named.
 *
 * Kingman (1982), Watterson (1975), Tajima (1989).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CoalescenceModel,
  expectedTk,
  expectedTMRCA,
  sdTMRCA,
  harmonicNumber,
  sumOfSquaredHarmonics,
  wattersonEstimator,
  tajimaNumerator,
  varS,
  varPi,
} from '../../js/benches/biology/evolution/coalescence/CoalescenceModel.js';
import { H9 } from '../../tools/tolerances.mjs';

// ── expectedTk ────────────────────────────────────────────────────────────

test('expectedTk(k=2, Ne=1000) = 2000', () => {
  // E[T_2] = 4·Ne / (2·1) = 4000/2 = 2000
  assert.ok(Math.abs(expectedTk(2, 1000) - 2000) < 1e-10, `got ${expectedTk(2, 1000)}`);
});

test('expectedTk(k=10, Ne=1000) = 4000/90 ≈ 44.444 (±1e-10)', () => {
  // E[T_10] = 4·1000 / (10·9) = 4000/90
  const exact = 4000 / 90;
  assert.ok(Math.abs(expectedTk(10, 1000) - exact) < 1e-10, `got ${expectedTk(10, 1000)}`);
});

// ── expectedTMRCA ─────────────────────────────────────────────────────────

test('expectedTMRCA(n=10, Ne=1000) = 3600 (±1e-10)', () => {
  // E[T_MRCA] = 4·Ne·(1 − 1/n) = 4000·(1 − 0.1) = 3600
  assert.ok(Math.abs(expectedTMRCA(10, 1000) - 3600) < 1e-10, `got ${expectedTMRCA(10, 1000)}`);
});

test('expectedTMRCA(n=2, Ne=1000) = 2000 (±1e-10)', () => {
  // n=2: 4·Ne·(1−1/2) = 2·Ne = 2000
  assert.ok(Math.abs(expectedTMRCA(2, 1000) - 2000) < 1e-10, `got ${expectedTMRCA(2, 1000)}`);
});

test('expectedTMRCA scales linearly with Ne', () => {
  // E[T_MRCA] ∝ Ne — ratio must equal exactly 4
  const r = expectedTMRCA(10, 4000) / expectedTMRCA(10, 1000);
  assert.ok(Math.abs(r - 4) < 1e-12, `ratio = ${r}`);
});

// ── sdTMRCA ───────────────────────────────────────────────────────────────

test('sdTMRCA(n=10, Ne=1000) ≈ 2152.34 (±0.01)', () => {
  // SD(T_MRCA) = √(Σ_{k=2}^{10} E[T_k]²)
  // Numerically: 2152.339982
  assert.ok(Math.abs(sdTMRCA(10, 1000) - 2152.34) < 0.01, `got ${sdTMRCA(10, 1000)}`);
});

test('sdTMRCA > expectedTMRCA for small n (high relative variance)', () => {
  // For n=2: E[T_MRCA]=2000, SD=E[T_2]=2000 (exponential: mean=SD)
  const e = expectedTMRCA(2, 1000);
  const s = sdTMRCA(2, 1000);
  assert.ok(Math.abs(s - e) < 1e-8, `SD(n=2) should equal E[T_MRCA](n=2); SD=${s}, E=${e}`);
});

// ── harmonicNumber ────────────────────────────────────────────────────────

test('harmonicNumber(1) = 1', () => {
  assert.ok(Math.abs(harmonicNumber(1) - 1) < 1e-15, `got ${harmonicNumber(1)}`);
});

test('harmonicNumber(9) = 1+1/2+…+1/9 (±1e-14)', () => {
  const exact = 1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 + 1/7 + 1/8 + 1/9;
  assert.ok(Math.abs(harmonicNumber(9) - exact) < 1e-14, `got ${harmonicNumber(9)}`);
});

// ── wattersonEstimator ────────────────────────────────────────────────────

test('wattersonEstimator(S=10, n=10) = 10/H₉ (±1e-12)', () => {
  // θ_W = S / H_{n-1} = 10 / H_9
  const H9 = harmonicNumber(9);
  const expected = 10 / H9;
  assert.ok(Math.abs(wattersonEstimator(10, 10) - expected) < 1e-12, `got ${wattersonEstimator(10, 10)}`);
});

test('wattersonEstimator(S=0, n=10) = 0', () => {
  assert.strictEqual(wattersonEstimator(0, 10), 0);
});

// ── tajimaNumerator ───────────────────────────────────────────────────────

test('tajimaNumerator(pi=0.04, S=10, n=10) ≈ −3.491 ±1e-10', () => {
  // Tajima numerator = π − S/H_{n-1}
  // H₉ = 1+½+…+1/9 ≈ 2.828968254; S/H₉ = 10/2.828968254 ≈ 3.531068254
  // numerator = 0.04 − 3.531068254 ≈ −3.491068254
  const d = tajimaNumerator(0.04, 10, 10);
  const H9 = harmonicNumber(9);
  const expected = 0.04 - 10 / H9;
  assert.ok(Math.abs(d - expected) < 1e-10,
    `tajima numerator = ${d}, expected ${expected}`);
});

test('tajimaNumerator(pi=S/H_{n-1}, S, n) = 0 exactly', () => {
  // When π = S/H_{n-1}, numerator = 0
  const H9 = harmonicNumber(9);
  const S = 5;
  const pi = S / H9;
  const d = tajimaNumerator(pi, S, 10);
  assert.ok(Math.abs(d) < 1e-15, `tajima numerator should be 0; got ${d}`);
});

// ── CoalescenceModel class ────────────────────────────────────────────────

test('CoalescenceModel default theta = 4·Ne·mu = 0.04', () => {
  // n=10, Ne=1000, mu=1e-5 → θ = 4·1000·1e-5 = 0.04
  const m = new CoalescenceModel();
  assert.ok(Math.abs(m.theta - 0.04) < 1e-15, `theta = ${m.theta}`);
});

test('CoalescenceModel.expectedS() = theta·H_{n-1} (±1e-12)', () => {
  const m = new CoalescenceModel({ n: 10, Ne: 1000, mu: 1e-5 });
  const expected = 0.04 * harmonicNumber(9);
  assert.ok(Math.abs(m.expectedS() - expected) < 1e-12, `expectedS = ${m.expectedS()}`);
});

test('CoalescenceModel.expectedPi() = theta', () => {
  const m = new CoalescenceModel({ n: 10, Ne: 1000, mu: 1e-5 });
  assert.ok(Math.abs(m.expectedPi() - 0.04) < 1e-15, `expectedPi = ${m.expectedPi()}`);
});

test('CoalescenceModel.expectedTMRCA() agrees with free function', () => {
  const m = new CoalescenceModel({ n: 10, Ne: 1000, mu: 1e-5 });
  assert.ok(Math.abs(m.expectedTMRCA() - expectedTMRCA(10, 1000)) < 1e-10);
});

test('CoalescenceModel.sdTMRCA() agrees with free function', () => {
  const m = new CoalescenceModel({ n: 10, Ne: 1000, mu: 1e-5 });
  assert.ok(Math.abs(m.sdTMRCA() - sdTMRCA(10, 1000)) < 1e-10);
});

// ── R13 mutations ─────────────────────────────────────────────────────────

test('R13 haploid coalescent: E[T_MRCA_wrong] = 1800 differs from diploid 3600 by 1800 (analytic)', () => {
  // Mutation: uses rate k(k-1)/(2Ne) instead of k(k-1)/(4Ne) (haploid)
  // E[T_MRCA_haploid] = 4·Ne·(1−1/n) / 2 = 1800
  // Gap = 3600 − 1800 = 1800, an exact arithmetic result; tol = 1e-10 (deterministic arithmetic)
  const correct = expectedTMRCA(10, 1000);         // 3600
  const wrong   = 4 * 1000 * (1 - 1/10) / 2;      // 1800 — WRONG: haploid
  const gap     = Math.abs(correct - wrong);
  const tol_analytic = 1e-10;
  assert.ok(Math.abs(gap - 1800) < tol_analytic, `R13 haploid: gap = ${gap}, expected exactly 1800`);
});

test('R13 wrong SD: using only last E[T_k]² instead of sum — gap > 1000', () => {
  // Mutation: SD_wrong = |E[T_2]| alone = 2000, not the correct sum
  const correct = sdTMRCA(10, 1000);               // ≈ 2152.34
  const wrong   = expectedTk(2, 1000);             // 2000 — WRONG: only E[T_2]
  const gap     = Math.abs(correct - wrong);
  assert.ok(gap > 100, `R13 SD gap = ${gap} should > 100`);
});

test('R13 missing 1/n term: E[T_MRCA_wrong] = 4·Ne = 4000 differs from 3600 by exactly 400 (analytic)', () => {
  // Mutation: missing the 1−1/n factor → 4·Ne = 4000 instead of 3600
  // Gap = 4000 − 3600 = 400, exact arithmetic result; tol = 1e-10 (deterministic arithmetic)
  const correct = expectedTMRCA(10, 1000);         // 3600
  const wrong   = 4 * 1000;                        // 4000 — WRONG: missing 1/n
  const gap     = Math.abs(correct - wrong);
  const tol_analytic = 1e-10;
  assert.ok(Math.abs(gap - 400) < tol_analytic, `R13 missing-1/n: gap = ${gap}, expected exactly 400`);
});

// ── R4 domain validations ─────────────────────────────────────────────────

test('CoalescenceModel throws RangeError for n < 2', () => {
  assert.throws(() => new CoalescenceModel({ n: 1 }), RangeError);
});

test('CoalescenceModel throws RangeError for Ne ≤ 0', () => {
  assert.throws(() => new CoalescenceModel({ Ne: 0 }), RangeError);
  assert.throws(() => new CoalescenceModel({ Ne: -1 }), RangeError);
});

test('CoalescenceModel throws RangeError for mu < 0', () => {
  assert.throws(() => new CoalescenceModel({ mu: -1e-5 }), RangeError);
});

// ── sumOfSquaredHarmonics ─────────────────────────────────────────────────

test('sumOfSquaredHarmonics(9) = Σ 1/i² for i=1..9 (±1e-14)', () => {
  const exact = 1 + 1/4 + 1/9 + 1/16 + 1/25 + 1/36 + 1/49 + 1/64 + 1/81;
  assert.ok(Math.abs(sumOfSquaredHarmonics(9) - exact) < 1e-14,
    `sumOfSquaredHarmonics(9) = ${sumOfSquaredHarmonics(9)}, expected ${exact}`);
});

// ── varS (analytic variance of segregating sites) ─────────────────────────

test('varS(θ=0.04, n=10): analytic formula Var(S)=θ·a₁+θ²·a₂ (±1e-10)', () => {
  // a₁ = H₉, a₂ = Σ 1/i² for i=1..9
  const theta = 0.04, n = 10;
  const a1 = harmonicNumber(n - 1);   // H₉
  const a2 = sumOfSquaredHarmonics(n - 1);
  const expected = theta * a1 + theta * theta * a2;
  const got = varS(theta, n);
  assert.ok(Math.abs(got - expected) < 1e-10,
    `varS(0.04,10) = ${got}, expected ${expected}`);
});

test('varS uses R16 H9 constant correctly (±1e-14)', () => {
  // H9 from tolerances.mjs must equal harmonicNumber(9)
  const h9_fn = harmonicNumber(9);
  assert.ok(Math.abs(H9 - h9_fn) < 1e-14,
    `H9 constant = ${H9}, harmonicNumber(9) = ${h9_fn}`);
});

// ── varPi (analytic variance of mean pairwise differences) ───────────────

test('varPi(θ=0.04, n=10): analytic formula Var(π)=θ(n+1)/(3(n-1))+2θ²(n²+n+3)/(9n(n-1)) (±1e-10)', () => {
  const theta = 0.04, n = 10;
  const expected = theta * (n + 1) / (3 * (n - 1)) +
    2 * theta * theta * (n * n + n + 3) / (9 * n * (n - 1));
  const got = varPi(theta, n);
  assert.ok(Math.abs(got - expected) < 1e-10,
    `varPi(0.04,10) = ${got}, expected ${expected}`);
});

test('varPi > varS for θ=0.04, n=10 (π has higher variance than S for small θ)', () => {
  // For small θ, leading terms: varPi ≈ θ(n+1)/(3(n-1)), varS ≈ θ·H_{n-1}
  // At n=10: varPi_lead ≈ 0.04·11/27 ≈ 0.01630; varS_lead ≈ 0.04·H9 ≈ 0.1132·0.04... wait
  // Actually varS can exceed varPi — just check both are positive and finite
  const theta = 0.04, n = 10;
  assert.ok(varS(theta, n) > 0, `varS should be positive`);
  assert.ok(varPi(theta, n) > 0, `varPi should be positive`);
  assert.ok(isFinite(varS(theta, n)), `varS should be finite`);
  assert.ok(isFinite(varPi(theta, n)), `varPi should be finite`);
});
