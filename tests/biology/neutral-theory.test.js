/**
 * neutral-theory.test.js — tests for NeutralTheoryModel.
 *
 * Tolerances analytically derived (R2).
 * R13 mutations explicitly named.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  NeutralTheoryModel,
  tFixDiffusion,
  tLossDiffusion,
  solveWFMarkov,
} from '../../js/benches/biology/evolution/neutral-theory/NeutralTheoryModel.js';

// ── Exact WF Markov chain ─────────────────────────────────────────────────

test('exact WF t_fix(N=25, k0=5) ≈ 92.8307849 (±0.001)', () => {
  const { t_fix } = solveWFMarkov(25, 5);
  assert.ok(Math.abs(t_fix - 92.8307849) < 0.001, `t_fix = ${t_fix}`);
});

test('exact WF t_loss(N=25, k0=5) ≈ 24.3271933 (±0.001)', () => {
  const { t_loss } = solveWFMarkov(25, 5);
  assert.ok(Math.abs(t_loss - 24.3271933) < 0.001, `t_loss = ${t_loss}`);
});

test('exact WF t_fix(N=50, k0=10) ≈ 187.4257380 (±0.001)', () => {
  const { t_fix } = solveWFMarkov(50, 10);
  assert.ok(Math.abs(t_fix - 187.4257380) < 0.001, `t_fix = ${t_fix}`);
});

test('exact WF t_loss(N=50, k0=10) ≈ 49.6798772 (±0.001)', () => {
  const { t_loss } = solveWFMarkov(50, 10);
  assert.ok(Math.abs(t_loss - 49.6798772) < 0.001, `t_loss = ${t_loss}`);
});

// ── Diffusion errors are positive and show 1/N scaling ────────────────────

test('diffusion overestimates t_fix for N=25 (error > 0)', () => {
  const diff = tFixDiffusion(0.1, 25);
  const { t_fix: exact } = solveWFMarkov(25, 5);
  assert.ok(diff > exact, `diffusion (${diff}) ≤ exact (${exact})`);
});

test('diffusion overestimates t_loss for N=25 (error > 0)', () => {
  const diff = tLossDiffusion(0.1, 25);
  const { t_loss: exact } = solveWFMarkov(25, 5);
  assert.ok(diff > exact, `diffusion (${diff}) ≤ exact (${exact})`);
});

test('1/N scaling: err_fix(N=50)/err_fix(N=25) ≈ 0.5 (within 40%)', () => {
  const diff25 = tFixDiffusion(0.1, 25);
  const diff50 = tFixDiffusion(0.1, 50);
  const exact25 = solveWFMarkov(25, 5).t_fix;
  const exact50 = solveWFMarkov(50, 10).t_fix;
  const err25 = (diff25 - exact25) / exact25;
  const err50 = (diff50 - exact50) / exact50;
  const ratio = err50 / err25;
  assert.ok(ratio >= 0.3 && ratio <= 0.7, `1/N scaling ratio = ${ratio}, expected ≈0.5±40%`);
});

// ── Diffusion formulas (Kimura & Ohta 1969) ───────────────────────────────

test('tFix formula: −4N(1−p)ln(1−p)/p gives ≈94.82 for N=25, p0=0.1 (±0.01)', () => {
  const tf = tFixDiffusion(0.1, 25);
  assert.ok(Math.abs(tf - 94.82) < 0.01, `tFix = ${tf}`);
});

test('tLoss formula: −4N·p·ln(p)/(1−p) gives ≈25.58 for N=25, p0=0.1 (±0.01)', () => {
  const tl = tLossDiffusion(0.1, 25);
  assert.ok(Math.abs(tl - 25.58) < 0.01, `tLoss = ${tl}`);
});

test('tFix(N=100) = 4·tFix(N=25) within 1e-10', () => {
  const tf100 = tFixDiffusion(0.1, 100);
  const tf25  = tFixDiffusion(0.1, 25);
  assert.ok(Math.abs(tf100 - 4 * tf25) < 1e-10, `tFix(N=100) = ${tf100}, 4×tFix(N=25) = ${4*tf25}`);
});

// ── R13 mutations ─────────────────────────────────────────────────────────

test('R13 swapped formulas: |t_fix − t_loss| > 60 (formulas swap distinguishable)', () => {
  // Mutation: t_fix_wrong = t_loss_correct (formulas swapped)
  const tf = tFixDiffusion(0.1, 25);
  const tl = tLossDiffusion(0.1, 25);
  assert.ok(Math.abs(tf - tl) > 60, `R13 swap gap = ${Math.abs(tf - tl)}`);
});

test('R13 haploid (−2N instead of −4N): gap ≈ t_fix/2 > 40', () => {
  // Mutation: haploid uses −2N factor instead of −4N
  const tf_diploid = tFixDiffusion(0.1, 25);
  const tf_haploid = -2 * 25 * 0.9 * Math.log(0.9) / 0.1;  // WRONG: −2N
  assert.ok(Math.abs(tf_diploid - tf_haploid) > 40,
    `R13 haploid gap = ${Math.abs(tf_diploid - tf_haploid)}`);
});

test('R13 fixation-prob=0 mutant: model.fixationProbability() = p₀ not 0', () => {
  // Mutation: wrong model returns 0 for fixation probability (treats allele as lethal).
  // The correct model returns p₀ = 0.1 (neutral allele); gap = 0.1 >> test tolerance.
  const m = new NeutralTheoryModel({ N: 25, p0: 0.1 });
  const u_correct = m.fixationProbability();  // must call the model
  const u_wrong   = 0;                        // lethal-allele mutation
  assert.ok(Math.abs(u_correct - u_wrong) > 0.04,
    `R13 fp=0 gap = ${Math.abs(u_correct - u_wrong)}`);
  assert.ok(Math.abs(u_correct - 0.1) < 1e-15, `model.fixationProbability() = ${u_correct}`);
});

// ── Fixation probability ───────────────────────────────────────────────────

test('fixationProbability() = p₀ exactly (neutral allele)', () => {
  const m = new NeutralTheoryModel({ N: 25, p0: 0.3 });
  assert.ok(Math.abs(m.fixationProbability() - 0.3) < 1e-15, `u = ${m.fixationProbability()}`);
});

// ── NeutralTheoryModel.exact() uses Markov chain ──────────────────────────

test('model.exact() t_fix for N=25, p0=0.1 matches direct solver ±0.001', () => {
  const m = new NeutralTheoryModel({ N: 25, p0: 0.1 });
  const { t_fix } = m.exact();
  assert.ok(Math.abs(t_fix - 92.8307849) < 0.001, `t_fix = ${t_fix}`);
});

// ── R4 domain validations ─────────────────────────────────────────────────

test('tFixDiffusion throws RangeError for p0 = 0', () => {
  assert.throws(() => tFixDiffusion(0, 25), RangeError);
});

test('tFixDiffusion throws RangeError for p0 = 1', () => {
  assert.throws(() => tFixDiffusion(1, 25), RangeError);
});

test('tFixDiffusion throws RangeError for N = 0', () => {
  assert.throws(() => tFixDiffusion(0.1, 0), RangeError);
});

test('NeutralTheoryModel throws RangeError for p0 outside (0,1)', () => {
  assert.throws(() => new NeutralTheoryModel({ p0: 0 }), RangeError);
  assert.throws(() => new NeutralTheoryModel({ p0: 1 }), RangeError);
});

test('NeutralTheoryModel throws RangeError for N ≤ 0', () => {
  assert.throws(() => new NeutralTheoryModel({ N: 0 }), RangeError);
});
