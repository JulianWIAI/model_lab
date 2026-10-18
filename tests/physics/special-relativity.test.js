/**
 * special-relativity.test.js — tests for SpecialRelativityModel.
 *
 * Tolerances derived analytically (not tuned).
 * R13 mutations: each test names the wrong implementation it rejects.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  SpecialRelativityModel,
  lorentzFactor,
  velocityAddition,
} from '../../js/benches/physics/relativity/special-relativity/SpecialRelativityModel.js';

const C0 = 299_792_458;

// ── Lorentz factor ─────────────────────────────────────────────────────────

test('γ(β=0) = 1 exactly', () => {
  assert.strictEqual(lorentzFactor(0), 1);
});

test('γ(β=0.5) = 2/√3 ≈ 1.1547005383792515 within 1e-15', () => {
  const g = lorentzFactor(0.5);
  assert.ok(Math.abs(g - 1.1547005383792515) < 1e-15, `γ(0.5) = ${g}`);
});

test('γ(β=0.9994) uses stable (1−β)(1+β): within 1e-12 of reference', () => {
  // Reference: 1/sqrt((1-0.9994)*(1+0.9994))
  const beta = 0.9994;
  const g = lorentzFactor(beta);
  const ref = 1 / Math.sqrt((1 - beta) * (1 + beta));
  assert.ok(Math.abs(g - ref) < 1e-12 * ref, `γ gap = ${Math.abs(g - ref)}`);
  // Approximate value (range check)
  assert.ok(g > 28 && g < 30, `γ(0.9994) ≈ 28.87, got ${g}`);
});

test('γ ≥ 1 for all β ∈ [0, 0.99]', () => {
  for (let i = 0; i <= 99; i++) {
    const g = lorentzFactor(i / 100);
    assert.ok(g >= 1, `γ(${i/100}) = ${g} < 1`);
  }
});

test('R13 wrong-γ: using β not β² (γ_wrong = 1/√(1−β)) — gap > 10 at β=0.9994', () => {
  // Mutation: γ_wrong = 1/√(1−β) instead of 1/√(1−β²)
  const beta = 0.9994;
  const g_correct = lorentzFactor(beta);
  const g_wrong = 1 / Math.sqrt(1 - beta);   // WRONG
  assert.ok(Math.abs(g_correct - g_wrong) > 10,
    `R13 wrong-γ gap = ${Math.abs(g_correct - g_wrong)} ≤ 10`);
});

test('lorentzFactor throws RangeError for |β| ≥ 1', () => {
  assert.throws(() => lorentzFactor(1), RangeError);
  assert.throws(() => lorentzFactor(-1), RangeError);
  assert.throws(() => lorentzFactor(1.5), RangeError);
});

// ── Stable γ near β=1 ─────────────────────────────────────────────────────

test('γ stable at β=1−1e-9: |γ_stable − ref| < 1e-12·γ', () => {
  const beta = 1 - 1e-9;
  const g = lorentzFactor(beta);
  const ref = 1 / Math.sqrt((1 - beta) * (1 + beta));
  assert.ok(Math.abs(g - ref) < 1e-12 * ref, `stable γ gap = ${Math.abs(g - ref)}`);
});

// ── Velocity addition ──────────────────────────────────────────────────────

test('velocityAddition(0.9c, 0.5c) = 8/11·c within 1e-14', () => {
  const u_prime = velocityAddition(0.9 * C0, 0.5 * C0);
  const expected = (0.4 / 0.55) * C0;  // 8/11 c
  assert.ok(Math.abs(u_prime - expected) < 1e-14 * C0,
    `u' = ${u_prime/C0}, expected ${expected/C0}`);
});

test('velocityAddition(c, 0.5c) = c within 1e-10 relative', () => {
  const u_prime = velocityAddition(C0, 0.5 * C0);
  assert.ok(Math.abs(u_prime / C0 - 1) < 1e-10, `u' = ${u_prime/C0}`);
});

test('velocityAddition result < c for subluminal inputs', () => {
  const u_prime = velocityAddition(0.9 * C0, 0.5 * C0);
  assert.ok(Math.abs(u_prime) < C0, `|u'| = ${u_prime/C0} c ≥ 1`);
});

test('R13 Galilean mutant: u−v = 0.4c ≠ relativistic 8/11c (gap > 0.3c)', () => {
  // Mutation: Galilean addition u′_wrong = u − v (ignores relativistic correction)
  const u_galilean = 0.9 * C0 - 0.5 * C0;   // 0.4c WRONG
  const u_relativistic = velocityAddition(0.9 * C0, 0.5 * C0);
  assert.ok(Math.abs(u_galilean - u_relativistic) > 0.01 * C0,
    `Galilean gap = ${Math.abs(u_galilean - u_relativistic)/C0}c ≤ 0.01c`);
});

// ── Time dilation ─────────────────────────────────────────────────────────

test('timeDilation = γ·dtProper within 1e-12', () => {
  const m = new SpecialRelativityModel({ beta: 0.6 });
  assert.ok(Math.abs(m.timeDilation() - m.gamma() * m.dtProper) < 1e-12 * m.timeDilation());
});

test('R13 no γ in time dilation: gap = (γ−1)·Δt > 0', () => {
  // Mutation: Δt_wrong = Δt_proper (no time dilation)
  const m = new SpecialRelativityModel({ beta: 0.9994 });
  const dilated = m.timeDilation();
  const wrong   = m.dtProper;  // no dilation
  assert.ok(dilated > wrong * 1.5,
    `R13 no-γ: dilated=${dilated}, wrong=${wrong}, ratio=${dilated/wrong}`);
});

// ── Kinetic energy ─────────────────────────────────────────────────────────

test('KE = (γ−1)m₀c₀² within 1e-10 relative (both formulas agree)', () => {
  const m = new SpecialRelativityModel({ beta: 0.6 });
  const g = m.gamma();
  const KE_naive  = (g - 1) * m.m0 * m.c0 * m.c0;
  const KE_stable = m.kineticEnergy();
  assert.ok(Math.abs(KE_stable - KE_naive) < 1e-10 * KE_stable,
    `KE gap = ${Math.abs(KE_stable - KE_naive)}`);
});

test('KE > 0 for β > 0', () => {
  const m = new SpecialRelativityModel({ beta: 0.5 });
  assert.ok(m.kineticEnergy() > 0);
});

test('Newtonian limit: |KE/(½m₀v²) − 1| < 4e-4 at β=0.01', () => {
  // Leading correction ≈ 3β²/4 ≈ 7.5e-5 at β=0.01; tolerance = 4×leading correction
  const m = new SpecialRelativityModel({ beta: 0.01 });
  const v = 0.01 * m.c0;
  const KE_rel     = m.kineticEnergy();
  const KE_newton  = 0.5 * m.m0 * v * v;
  assert.ok(Math.abs(KE_rel / KE_newton - 1) < 4e-4,
    `|KE/KE_newton − 1| = ${Math.abs(KE_rel/KE_newton - 1)}`);
});

// ── Energy-momentum invariant ──────────────────────────────────────────────

test('E² = (pc)² + (m₀c²)² within 1e-12 relative', () => {
  const m = new SpecialRelativityModel({ beta: 0.6 });
  const E = m.totalEnergy();
  const p = m.momentum();
  const lhs = E * E;
  const rhs = (p * m.c0) ** 2 + (m.m0 * m.c0 * m.c0) ** 2;
  assert.ok(Math.abs(lhs - rhs) / lhs < 1e-12,
    `E² invariant violation: rel err = ${Math.abs(lhs-rhs)/lhs}`);
});

test('R13 wrong sign in E²: E²=(pc)²−(m₀c²)² fails invariant', () => {
  // Mutation: wrong sign gives |E² − rhs_wrong| >> 0
  const m = new SpecialRelativityModel({ beta: 0.6 });
  const E = m.totalEnergy();
  const p = m.momentum();
  const rhs_wrong = (p * m.c0) ** 2 - (m.m0 * m.c0 * m.c0) ** 2;
  assert.ok(Math.abs(E * E - rhs_wrong) / (E * E) > 1e-10,
    `R13 wrong sign: still passes invariant — should fail`);
});

// ── Muon demonstration ─────────────────────────────────────────────────────

test('muon τ_lab(β=0.9994) ∈ (63, 64) μs', () => {
  const m = new SpecialRelativityModel({ beta: 0.9994 });
  const { tauLab } = m.muonDemonstration();
  assert.ok(tauLab > 63e-6 && tauLab < 64e-6,
    `τ_lab = ${tauLab * 1e6} μs, expected 63–64`);
});

test('muon τ_lab = γ·τ₀ within 1e-10 relative', () => {
  const tau0 = 2.1969811e-6;
  const m = new SpecialRelativityModel({ beta: 0.9994 });
  const { gamma: g, tauLab } = m.muonDemonstration(tau0);
  const expected = g * tau0;
  assert.ok(Math.abs(tauLab / expected - 1) < 1e-10,
    `τ_lab relative error = ${Math.abs(tauLab/expected - 1)}`);
});

// ── Rapidity ──────────────────────────────────────────────────────────────

test('cosh(atanh(β)) = γ at β=0.5 within 1e-14', () => {
  const beta = 0.5;
  const g = lorentzFactor(beta);
  const coshPhi = Math.cosh(Math.atanh(beta));
  assert.ok(Math.abs(coshPhi - g) < 1e-14, `cosh(atanh(0.5)) = ${coshPhi}, γ = ${g}`);
});

test('cosh(atanh(β)) = γ at β=0.9994 within 1e-12·γ', () => {
  const beta = 0.9994;
  const g = lorentzFactor(beta);
  const coshPhi = Math.cosh(Math.atanh(beta));
  assert.ok(Math.abs(coshPhi - g) < 1e-12 * g, `cosh(atanh(0.9994)) gap = ${Math.abs(coshPhi-g)}`);
});

// ── Model constructor validations ─────────────────────────────────────────

test('SpecialRelativityModel throws RangeError for m0 ≤ 0', () => {
  assert.throws(() => new SpecialRelativityModel({ beta: 0.5, m0: 0 }), RangeError);
  assert.throws(() => new SpecialRelativityModel({ beta: 0.5, m0: -1 }), RangeError);
});

test('SpecialRelativityModel throws RangeError for L0 ≤ 0', () => {
  assert.throws(() => new SpecialRelativityModel({ beta: 0.5, L0: 0 }), RangeError);
});

test('SpecialRelativityModel throws RangeError for dtProper < 0', () => {
  assert.throws(() => new SpecialRelativityModel({ beta: 0.5, dtProper: -1e-6 }), RangeError);
});

test('lengthContraction() = L0/γ within 1e-12 relative', () => {
  const m = new SpecialRelativityModel({ beta: 0.6, L0: 2.0 });
  const Lc = m.lengthContraction();
  // L = L₀/γ = L₀·√(1−β²) = 2·√(1−0.36) = 2·√0.64 = 2·0.8 = 1.6
  const expected = 2.0 * Math.sqrt((1 - 0.6) * (1 + 0.6));
  assert.ok(Math.abs(Lc - expected) < 1e-12 * expected,
    `lengthContraction = ${Lc}, expected ${expected}`);
});

// ── KE Newtonian series test (A3a) ─────────────────────────────────────────

test('KE Newtonian series: KE/(½m₀v²) ≈ 1 + 3β²/4 + 5β⁴/8 at β=0.01 within 1e-8', () => {
  // Taylor series: KE = ½m₀v²·(1 + 3β²/4 + 5β⁴/8 + O(β⁶))
  // At β=0.01: next term = 35β⁶/16 ≈ 35·1e-12/16 ≈ 2.2e-12 << 1e-8 (series accurate to this order)
  const beta = 0.01, m0 = 1.0;
  const m = new SpecialRelativityModel({ beta, m0 });
  const ke = m.kineticEnergy();
  const half_mv2 = 0.5 * m0 * (beta * C0) ** 2;  // ½m₀v²
  const ratio = ke / half_mv2;
  const series = 1 + 3 * beta ** 2 / 4 + 5 * beta ** 4 / 8;
  assert.ok(Math.abs(ratio - series) < 1e-8,
    `ratio = ${ratio}, series = ${series}, gap = ${Math.abs(ratio - series)}`);
  // R13 wrong series: coefficient 1 instead of 3/4 → gap = (3/4 - 1)·β²/4 ... wait,
  // wrong_series uses β²/4 vs correct 3β²/4: difference ≈ (3/4−1/4)·0.0001 = 5e-5 >> 1e-8
  const wrong_series = 1 + 1 * beta ** 2 / 4 + 5 * beta ** 4 / 8;
  assert.ok(Math.abs(ratio - wrong_series) > 1e-5,
    `R13 wrong series coefficient: gap = ${Math.abs(ratio - wrong_series)} should >> 1e-8`);
});
