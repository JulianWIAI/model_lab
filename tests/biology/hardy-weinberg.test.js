/**
 * Tests for HardyWeinbergModel.
 *
 * Key analytic results tested:
 *   Neutral: p constant over 1000 generations.
 *   Selection only (waa=0): q declines, equilibrium not at 0 unless mu=0.
 *   Mutation–selection balance (recessive):
 *     waa=0 (s=1), mu=0.001: q̂ ≈ √(μ/s) = √0.001 ≈ 0.0316
 *   Mutation–selection balance (dominant, h=0.5):
 *     q̂ ≈ μ/(h·s) = 0.001/(0.5·1) = 0.002
 *   Migration equilibrium: p → migrantFreq at high m.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HardyWeinbergModel } from '../../js/benches/biology/genetics/hardy-weinberg/HardyWeinbergModel.js';
import { RootFinding } from '../../js/core/RootFinding.js';

function near(got, want, tol, label) {
  assert.ok(
    Math.abs(got - want) <= tol,
    `${label}: expected ${want} ±${tol}, got ${got}`,
  );
}

test('Neutral (w=1, mu=nu=0, m=0): p unchanged after 1000 generations', () => {
  const m = new HardyWeinbergModel({ p: 0.3, wAA: 1, wAa: 1, waa: 1 });
  for (let i = 0; i < 1000; i++) m.step();
  near(m.p, 0.3, 1e-10, 'neutral p after 1000 gen');
});

test('genotypeFrequencies(): AA + Aa + aa === 1', () => {
  const m = new HardyWeinbergModel({ p: 0.4 });
  const { AA, Aa, aa } = m.genotypeFrequencies();
  near(AA + Aa + aa, 1, 1e-12, 'genotype sum');
});

test('genotypeFrequencies() at p=0.5: AA=0.25, Aa=0.5, aa=0.25', () => {
  const m = new HardyWeinbergModel({ p: 0.5 });
  const { AA, Aa, aa } = m.genotypeFrequencies();
  near(AA, 0.25, 1e-12, 'AA at p=0.5');
  near(Aa, 0.5,  1e-12, 'Aa at p=0.5');
  near(aa, 0.25, 1e-12, 'aa at p=0.5');
});

test('Selection only (waa=0, mu=0): q declines from 0.5 after 100 gen', () => {
  const m = new HardyWeinbergModel({ p: 0.5, waa: 0, mu: 0, nu: 0 });
  for (let i = 0; i < 100; i++) m.step();
  assert.ok(m.p > 0.5, `p should increase (aa selected against): p=${m.p}`);
});

test('Mutation–selection balance recessive (waa=0, mu=0.001): q̂ ≈ 0.0316 ±0.005', () => {
  // q̂ = √(μ/s) where s=1 (recessive lethal), q̂ = √0.001 ≈ 0.03162
  const m = new HardyWeinbergModel({
    p: 0.9, wAA: 1, wAa: 1, waa: 0, mu: 0.001, nu: 0,
  });
  const eq = m.equilibrium();
  const qEq = 1 - eq;
  near(qEq, Math.sqrt(0.001), 0.005, 'q̂ recessive mut-sel balance');
});

test('Mutation–selection balance dominant (wAa≈waa<wAA, h=0.5): q̂ ≈ μ/(h·s) ±0.001', () => {
  // Dominant deleterious allele a: wAA=1, wAa=1-h·s=1-0.5*1=0.5, waa=0 (s=1, h=0.5)
  // q̂ ≈ μ/(h·s) = 0.001/(0.5) = 0.002
  const m = new HardyWeinbergModel({
    p: 0.98, wAA: 1, wAa: 0.5, waa: 0, mu: 0.001, nu: 0,
  });
  const eq = m.equilibrium();
  const qEq = 1 - eq;
  near(qEq, 0.001 / 0.5, 0.001, 'q̂ dominant mut-sel balance');
});

test('Migration only (w=1, mu=0, m=0.1, mp=0.8): equilibrium p → 0.8 (±0.01)', () => {
  const m = new HardyWeinbergModel({
    p: 0.2, wAA: 1, wAa: 1, waa: 1, mu: 0, nu: 0,
    migrationRate: 0.1, migrantFreq: 0.8,
  });
  const eq = m.equilibrium();
  near(eq, 0.8, 0.01, 'migration equilibrium');
});

test('reset() restores initial state', () => {
  const m = new HardyWeinbergModel({ p: 0.3 });
  for (let i = 0; i < 50; i++) m.step();
  assert.ok(m.generation === 50);
  m.reset();
  assert.equal(m.generation, 0);
  near(m.p, 0.3, 1e-12, 'p after reset');
});

// ── A2-2a: step() unit test for generation counter ─────────────────────────

test('step() increments generation: after k steps, model.generation === k', () => {
  const m = new HardyWeinbergModel({ p: 0.5 });
  const k = 7;
  for (let i = 0; i < k; i++) m.step();
  assert.strictEqual(m.generation, k, `generation should be ${k}, got ${m.generation}`);
});

test('step() p matches independent recursion within 1e-12', () => {
  // p_{k+1} = (p²·wAA + p·q·wAa) / wBar — apply independently for k=5 steps
  const p0 = 0.3, wAA = 1.2, wAa = 1.0, waa = 0.8;
  const m = new HardyWeinbergModel({ p: p0, wAA, wAa, waa, mu: 0, nu: 0, migrationRate: 0 });
  // Independent recursion
  let p = p0;
  const k = 5;
  for (let i = 0; i < k; i++) {
    const q = 1 - p;
    const wBar = p*p*wAA + 2*p*q*wAa + q*q*waa;
    p = (p*p*wAA + p*q*wAa) / wBar;
  }
  for (let i = 0; i < k; i++) m.step();
  assert.ok(Math.abs(m.p - p) < 1e-12, `m.p=${m.p}, independent=${p}, diff=${Math.abs(m.p-p)}`);
});

// ── A2-2b: Label fixes (R18) ────────────────────────────────────────────────

test('genotype labels are exactly ["AA", "Aa", "aa"] in genotypeFrequencies()', () => {
  // The model returns {AA, Aa, aa} — check keys are exactly these
  const m = new HardyWeinbergModel({ p: 0.5 });
  const freqs = m.genotypeFrequencies();
  assert.ok('AA' in freqs, 'missing AA key');
  assert.ok('Aa' in freqs, 'missing Aa key');
  assert.ok('aa' in freqs, 'missing aa key');
  assert.ok(!('aA' in freqs), 'should not have aA key');
  assert.ok(!('AA' in freqs && 'Aa' in freqs && 'aa' in freqs && Object.keys(freqs).length === 3) === false,
    'should have exactly 3 keys');
});

// ── A2-2c: Equilibrium line — model correctly computes p* ─────────────────

test('equilibrium() with overdominance (wAa=1.5, wAA=waa=1): p* = 0.5 ±1e-6', () => {
  // Overdominance with symmetric fitnesses: p* = (wAa - waa) / (2·wAa - wAA - waa)
  // = (1.5-1) / (3-1-1) = 0.5/1 = 0.5
  const m = new HardyWeinbergModel({ p: 0.3, wAA: 1, wAa: 1.5, waa: 1, mu: 0, nu: 0 });
  const eq = m.equilibrium();
  near(eq, 0.5, 1e-6, 'overdominance p* = 0.5');
});

test('equilibrium() neutral (wAA=wAa=waa=1): p* = initial p (no change)', () => {
  const m = new HardyWeinbergModel({ p: 0.4, wAA: 1, wAa: 1, waa: 1 });
  const eq = m.equilibrium();
  near(eq, 0.4, 1e-9, 'neutral p* = p0');
});

// ── A2-2d: Integer generation ticks ────────────────────────────────────────

test('generation counter is integer after step()', () => {
  const m = new HardyWeinbergModel({ p: 0.5 });
  m.step();
  assert.strictEqual(m.generation, 1);
  assert.ok(Number.isInteger(m.generation), `generation must be integer`);
});

test('history[0] === p0 and history[1] set after first step', () => {
  const m = new HardyWeinbergModel({ p: 0.6, waa: 0 });
  assert.equal(m.history[0], 0.6);
  m.step();
  assert.ok(m.history[1] > 0.6, 'p should increase when aa selected against');
});

// ── A4-1: Tick-rate ratio (speed 1:10:100) ────────────────────────────────────
// The HW bench uses _stepsPerFrame. Test that calling step() N times at speed S
// gives S×N generations. This is a deterministic check — no stochastic tolerance needed.

test('speed 1/10/100: generation count ratio is exactly 1:10:100', () => {
  const framesPerRun = 20;
  const speeds = [1, 10, 100];
  const generationCounts = speeds.map(speed => {
    const m = new HardyWeinbergModel({ p: 0.5, wAA: 1.1, wAa: 1.0, waa: 0.9 });
    for (let frame = 0; frame < framesPerRun; frame++) {
      for (let s = 0; s < speed; s++) {
        m.step();
      }
    }
    return m.generation;
  });
  // speed=1: framesPerRun×1 = 20
  // speed=10: framesPerRun×10 = 200
  // speed=100: framesPerRun×100 = 2000
  assert.strictEqual(generationCounts[0], framesPerRun * 1, `speed=1: expected ${framesPerRun}`);
  assert.strictEqual(generationCounts[1], framesPerRun * 10, `speed=10: expected ${framesPerRun * 10}`);
  assert.strictEqual(generationCounts[2], framesPerRun * 100, `speed=100: expected ${framesPerRun * 100}`);
  // Ratio checks (within 10% as spec'd, but exact here since deterministic)
  const ratio10 = generationCounts[1] / generationCounts[0];
  const ratio100 = generationCounts[2] / generationCounts[0];
  assert.ok(ratio10 >= 9 && ratio10 <= 11, `ratio 10/1 = ${ratio10}, expected [9,11]`);
  assert.ok(ratio100 >= 90 && ratio100 <= 110, `ratio 100/1 = ${ratio100}, expected [90,110]`);
});

// ── A4-2: Equilibrium via Brent root finding ──────────────────────────────────
// For overdominance (wAa > wAA, wAa > waa), the equilibrium satisfies:
//   Δp = 0 → p*(wAA-wAa) + (1-p*)(wAa-waa) contributions balance
//   Fixed-point: p* = f(p*) where f(p) = (p²·wAA + p·(1-p)·wAa) / w̄(p)
//   Equivalently: g(p) = f(p) - p = 0
// Use Brent on g(p) over [0.01, 0.99] and compare to model.equilibrium().

test('equilibrium() matches Brent root for overdominance (wAA=1, wAa=1.5, waa=0.8)', () => {
  // RootFinding imported at top of file
  const wAA = 1, wAa = 1.5, waa = 0.8;
  const m = new HardyWeinbergModel({ p: 0.3, wAA, wAa, waa, mu: 0, nu: 0, migrationRate: 0 });

  // g(p) = next_p - p = 0 at equilibrium
  const g = (p) => {
    const q = 1 - p;
    const wBar = p * p * wAA + 2 * p * q * wAa + q * q * waa;
    if (wBar === 0) return 0;
    const pNext = (p * p * wAA + p * q * wAa) / wBar;
    return pNext - p;
  };

  const brentEq = RootFinding.brent(g, 0.01, 0.99, 1e-12);
  const modelEq = m.equilibrium(1e-12, 200000);

  assert.ok(Math.abs(brentEq - modelEq) < 1e-8,
    `Brent eq = ${brentEq}, model eq = ${modelEq}, diff = ${Math.abs(brentEq - modelEq)}`);
});

test('equilibrium() matches Brent root for mutation-selection balance', () => {
  // RootFinding imported at top of file
  const wAA = 1, wAa = 1, waa = 0, mu = 0.001, nu = 0;
  const m = new HardyWeinbergModel({ p: 0.9, wAA, wAa, waa, mu, nu, migrationRate: 0 });

  // One-generation map including selection + mutation
  const g = (p) => {
    const q = 1 - p;
    const wBar = p * p * wAA + 2 * p * q * wAa + q * q * waa;
    let pNew = wBar > 0 ? (p * p * wAA + p * q * wAa) / wBar : p;
    pNew = pNew * (1 - mu) + (1 - pNew) * nu;
    return pNew - p;
  };

  const brentEq = RootFinding.brent(g, 0.5, 0.999999, 1e-12);
  const modelEq = m.equilibrium(1e-12, 200000);

  assert.ok(Math.abs(brentEq - modelEq) < 1e-8,
    `Brent eq = ${brentEq}, model eq = ${modelEq}, diff = ${Math.abs(brentEq - modelEq)}`);
});
