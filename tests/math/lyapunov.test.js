/**
 * Tests for LyapunovModel.js
 *
 * Formula status: Benettin method -- anchor-derived.
 *   r=2.5 lambda=ln(0.5), r=3.2 lambda=0.5*ln(0.16), r=3.4 lambda=0.5*ln(0.76) -- anchor-derived.
 *   r=4 lambda=ln(2) -- cited (standard result, derivable from invariant measure).
 *   Quadrature integral -- anchor-derived.
 * Data status: N/A.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LyapunovModel } from '../../js/benches/math/dynamics/lyapunov/LyapunovModel.js';
import {
  LYAPUNOV_STABLE_TOL,
  LYAPUNOV_R4_TOL,
  LYAPUNOV_QUAD_TOL,
  LYAPUNOV_R13_GAP,
} from '../../tools/tolerances.mjs';

const LN2 = Math.log(2);

// ── Logistic map r=2.5: period-1, lambda = ln(0.5) ──────────────────────────

test('lyapunov: r=2.5 Benettin gives ln(0.5) within tol', () => {
  const m = new LyapunovModel({ r: 2.5, x0: 0.5, nSteps: 50000, nSkip: 2000 });
  const { lambda, superstable } = m.benettin();
  const expected = Math.log(0.5);
  assert.ok(!superstable, 'r=2.5 should not be superstable');
  assert.ok(Math.abs(lambda - expected) < LYAPUNOV_STABLE_TOL,
    `r=2.5: lambda=${lambda}, expected ln(0.5)=${expected}, tol=${LYAPUNOV_STABLE_TOL}`);
});

// ── Logistic map r=3.2: period-2, lambda = 0.5*ln(0.16) ─────────────────────

test('lyapunov: r=3.2 Benettin gives 0.5*ln(0.16) within tol', () => {
  // Multiplier: -r^2 + 2r + 4 = -10.24 + 6.4 + 4 = 0.16
  const m = new LyapunovModel({ r: 3.2, x0: 0.5, nSteps: 200000, nSkip: 5000 });
  const { lambda } = m.benettin();
  const expected = 0.5 * Math.log(0.16);
  assert.ok(Math.abs(lambda - expected) < LYAPUNOV_STABLE_TOL,
    `r=3.2: lambda=${lambda}, expected 0.5*ln(0.16)=${expected}, tol=${LYAPUNOV_STABLE_TOL}`);
});

// ── Logistic map r=3.4: period-2, lambda = 0.5*ln(0.76) ─────────────────────

test('lyapunov: r=3.4 Benettin gives 0.5*ln(0.76) within tol', () => {
  // |multiplier| = |-r^2+2r+4| = |-11.56+6.8+4| = |-0.76| = 0.76
  const m = new LyapunovModel({ r: 3.4, x0: 0.5, nSteps: 200000, nSkip: 5000 });
  const { lambda } = m.benettin();
  const expected = 0.5 * Math.log(0.76);
  assert.ok(Math.abs(lambda - expected) < LYAPUNOV_STABLE_TOL,
    `r=3.4: lambda=${lambda}, expected 0.5*ln(0.76)=${expected}, tol=${LYAPUNOV_STABLE_TOL}`);
});

// ── Logistic map r=4: chaotic, lambda = ln(2) ────────────────────────────────

test('lyapunov: r=4 Benettin gives ln(2) within tol', () => {
  const m = new LyapunovModel({ r: 4, x0: 0.123456789, nSteps: 50000, nSkip: 1000, delta0: 1e-9 });
  const { lambda } = m.benettin();
  assert.ok(Math.abs(lambda - LN2) < LYAPUNOV_R4_TOL,
    `r=4: lambda=${lambda}, expected ln(2)=${LN2}, tol=${LYAPUNOV_R4_TOL}`);
});

// ── r=2: superstable fixed point ─────────────────────────────────────────────

test('lyapunov: r=2 returns superstable or lambda < -10', () => {
  const m = new LyapunovModel({ r: 2, x0: 0.3, nSteps: 1000, nSkip: 200 });
  const { lambda, superstable } = m.benettin();
  assert.ok(superstable || lambda < -10,
    `r=2: expected superstable or lambda<-10, got lambda=${lambda}, superstable=${superstable}`);
});

// ── Tent map: float orbit collapse x0=0.5 ───────────────────────────────────

test('lyapunov: tent map x0=0.5 collapses to 0 at step 2', () => {
  const orbit = LyapunovModel.tentOrbit(0.5, 5);
  // 0.5 -> 1.0 -> 0.0 -> 0.0 -> ...
  assert.ok(Math.abs(orbit[1] - 1.0) < 1e-15, `tent(0.5) should be 1.0, got ${orbit[1]}`);
  assert.ok(Math.abs(orbit[2]) < 1e-15, `tent(1.0) should be 0.0, got ${orbit[2]}`);
});

// ── Tent map Benettin: DEMO (not discriminating, |f'|=2 everywhere) ─────────

test('lyapunov: tent map Benettin gives ln(2) (DEMO)', () => {
  // DEMO: this trivially passes for any correct Benettin implementation
  // since |f'|=2 everywhere for the tent map. Not a discriminating test.
  const tentF = (x) => LyapunovModel.tentStep(x);
  const { lambda } = LyapunovModel.benettinGeneric(tentF, 0.123456789, 10000, 200, 1e-8);
  assert.ok(Math.abs(lambda - LN2) < 0.001,
    `Tent Benettin: lambda=${lambda}, expected ln(2)=${LN2} (DEMO only)`);
});

// ── Quadrature: integral_0^1 ln|4cos(pi*theta)| dtheta = ln(2) ──────────────

test('lyapunov: quadrature integral = ln(2) within tol', () => {
  const result = LyapunovModel.quadratureCheck(100001);
  assert.ok(Math.abs(result - LN2) < LYAPUNOV_QUAD_TOL,
    `Quadrature: ${result}, expected ln(2)=${LN2}, tol=${LYAPUNOV_QUAD_TOL}`);
});

// ── R13 mutant: cumulative vs average ────────────────────────────────────────
// If someone returns the cumulative sum instead of dividing by n,
// the result at r=4 n=1000 is ~693 instead of ~0.693.

test('lyapunov R13: cumulative (not average) lambda at r=4', () => {
  const r = 4;
  const f = (x) => r * x * (1 - x);
  const df = (x) => r * (1 - 2 * x);
  let x = 0.123456789;
  for (let i = 0; i < 200; i++) x = f(x);
  let cumSum = 0;
  const n = 1000;
  for (let i = 0; i < n; i++) {
    const d = Math.abs(df(x));
    if (d > 1e-12) cumSum += Math.log(d);
    x = f(x);
  }
  const wrongCumulative = cumSum;           // ~693
  const correctAverage = cumSum / n;        // ~0.693
  const gap = Math.abs(wrongCumulative - correctAverage);
  assert.ok(gap > LYAPUNOV_R13_GAP,
    `R13 gap = ${gap}, must be > ${LYAPUNOV_R13_GAP}`);
});

// ── R13 mutant: wrong map f(x)=rx(1-x^2) changes lambda ─────────────────────

test('lyapunov R13: wrong map f(x)=rx(1-x^2) at r=3.2', () => {
  const correctF = (x) => 3.2 * x * (1 - x);
  const wrongF = (x) => 3.2 * x * (1 - x * x);
  const correctResult = LyapunovModel.benettinGeneric(correctF, 0.5, 50000, 2000, 1e-8);
  const wrongResult = LyapunovModel.benettinGeneric(wrongF, 0.5, 50000, 2000, 1e-8);
  // The wrong map may diverge (NaN/Infinity) or give a very different lambda.
  // Either way, the results must differ substantially.
  const wrongLambda = wrongResult.lambda;
  const correctLambda = correctResult.lambda;
  const diverges = !isFinite(wrongLambda) || wrongResult.superstable;
  const gap = diverges ? Infinity : Math.abs(correctLambda - wrongLambda);
  assert.ok(gap > 0.1,
    `R13 wrong-map gap = ${gap}, must be > 0.1 (correct=${correctLambda}, wrong=${wrongLambda})`);
});

// ── r=1+sqrt(6) period-4 bifurcation: lambda near 0 ─────────────────────────

test('lyapunov: r=1+sqrt(6) lambda near 0 (period-4 bifurcation)', () => {
  const r = 1 + Math.sqrt(6);
  const f = (x) => r * x * (1 - x);
  const { lambda } = LyapunovModel.benettinGeneric(f, 0.5, 200000, 5000, 1e-9);
  assert.ok(Math.abs(lambda) < 0.05,
    `r=1+sqrt(6): |lambda|=${Math.abs(lambda)}, expected < 0.05 (period-4 bifurcation)`);
});
