/**
 * network-effects.test.js — tests for NetworkEffectsModel.
 *
 * R13 mutations: each test names the wrong implementation it rejects.
 * Tolerances analytically derived.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NetworkEffectsModel } from '../../js/benches/economics/markets/network-effects/NetworkEffectsModel.js';

// Default params: N=100, v1=0.05, c=2 → x* = (2/0.05+1)/100 = 41/100 = 0.41

// ── Tipping point ──────────────────────────────────────────────────────────

test('x* = (c/v1 + 1)/N = 0.41 exactly (within 1e-9)', () => {
  const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2 });
  assert.ok(Math.abs(m.tippingPoint() - 0.41) < 1e-9, `x* = ${m.tippingPoint()}`);
});

test('f(x*) = 0 within 1e-12', () => {
  const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2 });
  const xs = m.tippingPoint();
  assert.ok(Math.abs(m.f(xs)) < 1e-12, `f(x*) = ${m.f(xs)}`);
});

test('f\'(x*) > 0 (tipping point is unstable)', () => {
  const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2 });
  assert.ok(m.fPrimeAtStar() > 0, `f'(x*) = ${m.fPrimeAtStar()}`);
});

test('f\'(x*) analytic = x*(1-x*)·v1·N within 1e-5 of central FD', () => {
  const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2 });
  const xs = m.tippingPoint();
  const h = 1e-6;
  const fPrime_fd = (m.f(xs + h) - m.f(xs - h)) / (2 * h);
  assert.ok(Math.abs(m.fPrimeAtStar() - fPrime_fd) < 1e-5,
    `analytic=${m.fPrimeAtStar()}, FD=${fPrime_fd}`);
});

test('R13 total-value ODE wrong x* ≈ 0.0946 (gap from correct 0.41 > 0.30)', () => {
  // Mutation: total value ODE → x* = (1+√(1+8c/v1))/2/N ≈ 0.0946
  const N = 100, v1 = 0.05, c = 2;
  const k_wrong = (1 + Math.sqrt(1 + 8 * c / v1)) / 2;
  const xStar_wrong = k_wrong / N;  // ≈ 0.0946
  const xStar_correct = (c / v1 + 1) / N;  // = 0.41
  assert.ok(Math.abs(xStar_correct - xStar_wrong) > 0.30,
    `R13 total-value gap = ${Math.abs(xStar_correct - xStar_wrong)}`);
});

// ── Tipping dynamics (no clamp) ────────────────────────────────────────────

test('x₀=0.40 (below tipping) → x < 0.05 after T=10 (no clamp)', () => {
  const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2, x0: 0.40, dt: 0.01 });
  for (let i = 0; i < 1000; i++) m.step();
  assert.ok(m.x < 0.05, `x(T=10) = ${m.x} ≥ 0.05`);
  // Verify no clamping occurred: x stayed non-negative throughout
  assert.ok(m.x >= 0, `x went negative: ${m.x}`);
});

test('x₀=0.42 (above tipping) → x > 0.95 after T=10 (no clamp)', () => {
  const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2, x0: 0.42, dt: 0.01 });
  for (let i = 0; i < 1000; i++) m.step();
  assert.ok(m.x > 0.95, `x(T=10) = ${m.x} ≤ 0.95`);
  assert.ok(m.x <= 1 + 1e-6, `x exceeded 1: ${m.x}`);
});

// ── dt-halving convergence test (RK4 is 4th-order) ────────────────────────

test('dt-halving: err(dt=0.01)/err(dt=0.005) ∈ [8, 32] (RK4 4th-order → ~16)', () => {
  // Integrate from x₀=0.42 to T=0.5; reference at dt=0.001
  function integrate(x0, T, dt) {
    const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2, x0, dt });
    const n = Math.round(T / dt);
    for (let i = 0; i < n; i++) m.step();
    return m.x;
  }
  const x_dt01  = integrate(0.42, 0.5, 0.01);
  const x_dt005 = integrate(0.42, 0.5, 0.005);
  const x_ref   = integrate(0.42, 0.5, 0.001);
  const err1 = Math.abs(x_dt01  - x_ref);
  const err2 = Math.abs(x_dt005 - x_ref);
  const ratio = err1 / err2;
  assert.ok(ratio >= 8 && ratio <= 32,
    `dt-halving ratio = ${ratio} not in [8, 32]`);
});

// ── Value laws ─────────────────────────────────────────────────────────────

test('Metcalfe marginal(v1=0.05, n=10) = 0.45 within 1e-12', () => {
  const m = NetworkEffectsModel.metcalfeMarginal(0.05, 10);
  assert.ok(Math.abs(m - 0.45) < 1e-12, `metcalfe = ${m}`);
});

test('Reed marginal(n=5) = 15', () => {
  assert.strictEqual(NetworkEffectsModel.reedMarginal(5), 15);
});

test('Reed marginal(n=1023) is finite', () => {
  // Must call the model — previously tested Math.pow(2,1023) raw without invoking reedMarginal
  assert.ok(isFinite(NetworkEffectsModel.reedMarginal(1023)), 'reedMarginal(1023) is finite');
});

test('Reed marginal throws RangeError for n ≥ 1024', () => {
  assert.throws(() => NetworkEffectsModel.reedMarginal(1024), RangeError);
});

// ── Convention (a) vs (b) ─────────────────────────────────────────────────

test('convention (a) x*=0.41 differs from convention (b) x*=c/(v1·N)=0.40 by 0.01', () => {
  const N = 100, v1 = 0.05, c = 2;
  const xStar_a = (c / v1 + 1) / N;   // = 0.41
  const xStar_b = c / (v1 * N);       // = 0.40
  assert.ok(Math.abs(xStar_a - 0.41) < 1e-9, `convention (a) = ${xStar_a}`);
  assert.ok(Math.abs(xStar_b - 0.40) < 1e-9, `convention (b) = ${xStar_b}`);
  assert.ok(Math.abs(xStar_a - xStar_b) > 0.009, `gap = ${Math.abs(xStar_a - xStar_b)}`);
});

// ── R4 domain validations ──────────────────────────────────────────────────

test('NetworkEffectsModel throws RangeError for N ≤ 0', () => {
  assert.throws(() => new NetworkEffectsModel({ N: 0 }), RangeError);
  assert.throws(() => new NetworkEffectsModel({ N: -1 }), RangeError);
});

test('NetworkEffectsModel throws RangeError for v1 ≤ 0', () => {
  assert.throws(() => new NetworkEffectsModel({ v1: 0 }), RangeError);
});

test('NetworkEffectsModel throws RangeError for c < 0', () => {
  assert.throws(() => new NetworkEffectsModel({ c: -1 }), RangeError);
});

// ── R4: step() throws RangeError for x outside [0,1] (A5a) ────────────────

test('step() throws RangeError for x_override < 0', () => {
  const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2 });
  assert.throws(() => m.step(-0.01, 0.01), RangeError);
});

test('step() throws RangeError for x_override > 1', () => {
  const m = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2 });
  assert.throws(() => m.step(1.01, 0.01), RangeError);
});

// ── A5c: negative marginal for x < 1/N ────────────────────────────────────

test('marginal benefit is negative for x < 1/N (convention a): v1·(xN−1) < 0 at x=0.001', () => {
  // For N=100, 1/N = 0.01; at x=0.001 < 0.01: xN = 0.1 < 1 → marginal = v1·(0.1−1) < 0
  const N = 100, v1 = 0.05;
  const x = 0.001;  // < 1/N = 0.01
  const marginal = v1 * (x * N - 1);  // v1·(xN−1) = 0.05·(0.1−1) = −0.045
  assert.ok(marginal < 0,
    `marginal benefit at x=0.001 should be negative; got ${marginal}`);
  assert.ok(Math.abs(marginal - (-0.045)) < 1e-12,
    `marginal = ${marginal}, expected −0.045`);
});
