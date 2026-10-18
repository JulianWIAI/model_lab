/**
 * Tests for ClausiusClapeyronModel.js
 *
 * Formula status: CC equation -- anchor-derived. R = N_A*k_B -- identity (exact).
 *   DH_vap = 40660 J/mol -- NIST Chemistry WebBook (UNVERIFIED, fetch failed).
 * Data status: DH_vap UNVERIFIED.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ClausiusClapeyronModel, R_GAS } from '../../js/benches/chemistry/thermodynamics/clausius-clapeyron/ClausiusClapeyronModel.js';
import {
  CC_R_IDENTITY_TOL,
  CC_DPDT_TOL,
  CC_P363_ANCHOR,
  CC_P363_REL_TOL,
  CC_RK4_RATIO_LO,
  CC_RK4_RATIO_HI,
  CC_TB_RECOVERY_TOL,
} from '../../tools/tolerances.mjs';

const m = new ClausiusClapeyronModel();

// ── R identity: N_A * k_B ───────────────────────────────────────────────────

test('clausius-clapeyron: R = N_A * k_B identity', () => {
  const { R_computed, R_stored, diff } = ClausiusClapeyronModel.verifyR();
  assert.ok(diff < CC_R_IDENTITY_TOL,
    `|R_computed(${R_computed}) - R_stored(${R_stored})| = ${diff}, must < ${CC_R_IDENTITY_TOL}`);
});

// ── dP/dT at T_b ────────────────────────────────────────────────────────────

test('clausius-clapeyron: dP/dT at T=373.15, P=101325', () => {
  const slope = m.dPdT(373.15, 101325);
  // 40660 * 101325 / (8.314462618 * 373.15^2) ~ 3558.63 Pa/K
  assert.ok(slope > 3500 && slope < 3600,
    `dP/dT = ${slope}, expected ~ 3558.6 Pa/K`);
  // More precise check
  const expected = 40660 * 101325 / (R_GAS * 373.15 * 373.15);
  assert.ok(Math.abs(slope - expected) < CC_DPDT_TOL,
    `dP/dT diff = ${Math.abs(slope - expected)}`);
});

// ── Closed-form P(363.15 K) pinned to anchor ─────────────────────────────────

test('clausius-clapeyron: P(363.15K) closed form matches anchor', () => {
  const P = m.pressure(363.15);
  const relErr = Math.abs(P - CC_P363_ANCHOR) / CC_P363_ANCHOR;
  assert.ok(relErr < CC_P363_REL_TOL,
    `P(363.15) = ${P}, anchor = ${CC_P363_ANCHOR}, relErr = ${relErr.toExponential(2)}, must < ${CC_P363_REL_TOL}`);
});

// ── RK4 h-halving ratio ~ 16 ────────────────────────────────────────────────

test('clausius-clapeyron: RK4 h-halving ratio in [14, 18]', () => {
  const P_closed = m.pressure(363.15);
  const P_rk4_h1 = m.rk4Integrate(373.15, 101325, -1.0, 10);
  const P_rk4_h05 = m.rk4Integrate(373.15, 101325, -0.5, 20);
  const err_h1 = Math.abs(P_rk4_h1 - P_closed);
  const err_h05 = Math.abs(P_rk4_h05 - P_closed);
  const ratio = err_h1 / err_h05;
  assert.ok(ratio >= CC_RK4_RATIO_LO && ratio <= CC_RK4_RATIO_HI,
    `h-halving ratio = ${ratio.toFixed(2)}, expected in [${CC_RK4_RATIO_LO}, ${CC_RK4_RATIO_HI}]`);
});

// ── RK4 h=0.5 relative accuracy ─────────────────────────────────────────────

test('clausius-clapeyron: RK4 h=0.5 within 1e-7 relative of closed form', () => {
  const P_closed = m.pressure(363.15);
  const P_rk4 = m.rk4Integrate(373.15, 101325, -0.5, 20);
  const relErr = Math.abs(P_rk4 - P_closed) / P_closed;
  assert.ok(relErr < 1e-7,
    `RK4 relErr = ${relErr.toExponential(2)}, must < 1e-7`);
});

// ── Round-trip consistency (non-circular) ────────────────────────────────────

test('clausius-clapeyron: round-trip consistency T_b recovery', () => {
  // Non-circular: use T_ref=360 K as reference, compute P_ref from CC
  const T_ref = 360.0;
  const P_ref = m.pressureFrom(T_ref, 373.15, 101325);
  const T_recovered = m.findBoilingPoint(101325, T_ref, P_ref);
  assert.ok(Math.abs(T_recovered - 373.15) < CC_TB_RECOVERY_TOL,
    `T_b recovered = ${T_recovered}, expected 373.15 +/- ${CC_TB_RECOVERY_TOL}`);
});

// ── R13 mutant: wrong sign dP/dT ────────────────────────────────────────────

test('clausius-clapeyron R13: wrong sign dP/dT', () => {
  const correct = m.dPdT(373.15, 101325);
  const wrong = -m.DH * 101325 / (R_GAS * 373.15 * 373.15);
  const gap = Math.abs(correct - wrong);
  assert.ok(gap > 7000,
    `R13 wrong-sign gap = ${gap}, must > 7000`);
});

// ── R13 mutant: T in Celsius instead of Kelvin ──────────────────────────────

test('clausius-clapeyron R13: T in Celsius (100 instead of 373.15)', () => {
  const correct = m.dPdT(373.15, 101325);
  const wrong = m.DH * 101325 / (R_GAS * 100 * 100);
  const gap = Math.abs(correct - wrong);
  assert.ok(gap > 3000,
    `R13 Celsius bug gap = ${gap}, must > 3000`);
});

// ── R13 mutant: DH in kJ (40.66 instead of 40660) ──────────────────────────

test('clausius-clapeyron R13: DH in kJ not J', () => {
  const correct = m.dPdT(373.15, 101325);
  const wrong = 40.66 * 101325 / (R_GAS * 373.15 * 373.15);
  const gap = Math.abs(correct - wrong);
  assert.ok(gap > 3000,
    `R13 kJ bug gap = ${gap}, must > 3000`);
});

// ── R13 mutant: DV=RT (missing P) ───────────────────────────────────────────

test('clausius-clapeyron R13: DV=RT bug (no P dependence)', () => {
  const correct = m.dPdT(373.15, 101325);
  const wrong = m.DH / (R_GAS * 373.15);  // missing P in numerator
  const gap = Math.abs(correct - wrong);
  assert.ok(gap > 100,
    `R13 DV=RT bug gap = ${gap}, must > 100`);
});

// ── Pressure at T_b should be P0 ────────────────────────────────────────────

test('clausius-clapeyron: pressure at T_b equals P0', () => {
  const P = m.pressure(373.15);
  assert.ok(Math.abs(P - 101325) < 0.01,
    `P(T_b) = ${P}, expected 101325`);
});
