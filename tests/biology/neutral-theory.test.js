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
  sampleBinomial,
} from '../../js/benches/biology/evolution/neutral-theory/NeutralTheoryModel.js';
import {
  derivedTol,
  WF_N25_K5_TFIX,
  WF_N25_K5_TLOSS,
  WF_N50_K10_TFIX,
  WF_N50_K10_TLOSS,
} from '../../tools/tolerances.mjs';

// ── mulberry32 seeded RNG (same as anchors script) ───────────────────────────
function mulberry32(seed) {
  return function() {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// ── Exact WF Markov chain ─────────────────────────────────────────────────

test('exact WF t_fix(N=25, k0=5) ≈ 92.8307849 (±0.001) [R16 shared constant]', () => {
  const { t_fix } = solveWFMarkov(25, 5);
  assert.ok(Math.abs(t_fix - WF_N25_K5_TFIX) < 0.001, `t_fix = ${t_fix}`);
});

test('exact WF t_loss(N=25, k0=5) ≈ 24.3271933 (±0.001) [R16 shared constant]', () => {
  const { t_loss } = solveWFMarkov(25, 5);
  assert.ok(Math.abs(t_loss - WF_N25_K5_TLOSS) < 0.001, `t_loss = ${t_loss}`);
});

test('exact WF t_fix(N=50, k0=10) ≈ 187.4257380 (±0.001) [R16 shared constant]', () => {
  const { t_fix } = solveWFMarkov(50, 10);
  assert.ok(Math.abs(t_fix - WF_N50_K10_TFIX) < 0.001, `t_fix = ${t_fix}`);
});

test('exact WF t_loss(N=50, k0=10) ≈ 49.6798772 (±0.001) [R16 shared constant]', () => {
  const { t_loss } = solveWFMarkov(50, 10);
  assert.ok(Math.abs(t_loss - WF_N50_K10_TLOSS) < 0.001, `t_loss = ${t_loss}`);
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

test('NeutralTheoryModel throws RangeError for N > 100 (BINV limit)', () => {
  // R4: BINV sampler supports only 2N ≤ 200 (N ≤ 100)
  assert.throws(() => new NeutralTheoryModel({ N: 101 }), RangeError);
});

// ── sampleBinomial: PMF chi-square test ───────────────────────────────────

test('sampleBinomial PMF test: Binomial(20, 0.3) chi-square < 45.3 (df=20, α=0.001)', () => {
  // Tolerance: χ²_{20, 0.999} ≈ 45.3
  const CHI_CRITICAL = 45.3;
  const n = 20, p = 0.3, nTrials = 5000;
  const rng = mulberry32(99991);
  const counts = new Array(n + 1).fill(0);
  for (let t = 0; t < nTrials; t++) counts[sampleBinomial(n, p, rng)]++;
  // Expected counts from binomial PMF
  const logFact = [0];
  for (let i = 1; i <= n; i++) logFact.push(logFact[i - 1] + Math.log(i));
  function binomPMF(k) {
    const lp = logFact[n] - logFact[k] - logFact[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p);
    return Math.exp(lp);
  }
  let chiSq = 0;
  for (let k = 0; k <= n; k++) {
    const exp = nTrials * binomPMF(k);
    if (exp >= 1) {  // only include cells with expected ≥ 1
      chiSq += (counts[k] - exp) ** 2 / exp;
    }
  }
  assert.ok(chiSq < CHI_CRITICAL,
    `chi-square = ${chiSq.toFixed(3)}, threshold = ${CHI_CRITICAL}`);
});

// ── sampleBinomial: martingale test ──────────────────────────────────────

// ── A3-7a: Log-log error slope over N=25,50,100 ────────────────────────────

test('diffusion error vs N: log-log slope in [−1.2, −0.8] (1/N scaling)', () => {
  // NOTE: solveWFMarkov(100, 20) works fine — the N>100 limit only applies to
  // NeutralTheoryModel constructor (BINV sampler). Direct solver has no such limit.
  const Ns = [25, 50, 100];
  const slopes = [];
  for (let i = 0; i < Ns.length - 1; i++) {
    const N1 = Ns[i], N2 = Ns[i + 1];
    const k1 = Math.round(0.2 * 2 * N1);  // k0 = 0.2 * 2N
    const k2 = Math.round(0.2 * 2 * N2);
    const diff1 = tFixDiffusion(k1 / (2 * N1), N1);
    const diff2 = tFixDiffusion(k2 / (2 * N2), N2);
    const exact1 = solveWFMarkov(N1, k1).t_fix;
    const exact2 = solveWFMarkov(N2, k2).t_fix;
    const err1 = Math.abs((diff1 - exact1) / exact1);
    const err2 = Math.abs((diff2 - exact2) / exact2);
    slopes.push(Math.log(err2 / err1) / Math.log(N2 / N1));
  }
  const avgSlope = slopes.reduce((a, b) => a + b, 0) / slopes.length;
  assert.ok(avgSlope >= -1.2 && avgSlope <= -0.8, `log-log slope = ${avgSlope}, expected in [-1.2, -0.8]`);
});

// ── A3-7b: Fixation probability mutant (1/N) ──────────────────────────────

test('R13 fixation-prob mutant (1/2N instead of p₀): gap > 0.04 at p₀=0.3, N=10', () => {
  const m = new NeutralTheoryModel({ N: 10, p0: 0.3 });
  const u_correct = m.fixationProbability();   // = p₀ = 0.3
  const u_wrong   = 1 / (2 * 10);              // haploid-single-copy = 0.05
  assert.ok(Math.abs(u_correct - u_wrong) > 0.04, `gap = ${Math.abs(u_correct - u_wrong)}`);
  assert.ok(Math.abs(u_correct - 0.3) < 1e-15, `u = ${u_correct}`);
});

// NOTE (plan): The WF simulation at N=25 cannot resolve the diffusion approximation error.
// At N=25, diffusion error ≈ 2.1% of t_fix ≈ 1.94 generations. The 4×SE of 20000 trials ≈ 4×0.68 ≈ 2.7.
// So gap ≈ 1.94 < 4×SE ≈ 2.7: simulation alone cannot distinguish diffusion from exact at N=25.
// Tests use the exact Markov chain directly (no simulation for this comparison).

// NOTE: The N>100 RangeError applies only to NeutralTheoryModel constructor (which uses
// sampleBinomial internally). solveWFMarkov(N, k0) has no such limit and works for any N.

// ── A3-7c: Pooled chi-square at several (n,p) including p<0.01 ────────────

test('sampleBinomial pooled chi-square at (n=20,p=0.3), (n=50,p=0.1), (n=100,p=0.005) — χ² < df*4', () => {
  const rng = mulberry32(99);
  const configs = [
    { n: 20, p: 0.3 },
    { n: 50, p: 0.1 },
    { n: 100, p: 0.005 },
  ];
  for (const { n, p } of configs) {
    const nTrials = 5000;
    const counts = new Array(n + 1).fill(0);
    for (let i = 0; i < nTrials; i++) counts[sampleBinomial(n, p, rng)]++;
    // Compute expected PMF
    const logFact = [0];
    for (let i = 1; i <= n; i++) logFact.push(logFact[i - 1] + Math.log(i));
    function binomPMF(k) {
      if (p <= 0 && k > 0) return 0;
      if (p >= 1 && k < n) return 0;
      const lp = logFact[n] - logFact[k] - logFact[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p);
      return Math.exp(lp);
    }
    // Pool bins with expected < 5
    const pooled = { obs: [], exp: [] };
    let obs_acc = 0, exp_acc = 0;
    for (let k = 0; k <= n; k++) {
      const exp = nTrials * binomPMF(k);
      obs_acc += counts[k];
      exp_acc += exp;
      if (exp_acc >= 5 || k === n) {
        pooled.obs.push(obs_acc);
        pooled.exp.push(exp_acc);
        obs_acc = 0; exp_acc = 0;
      }
    }
    const df = pooled.obs.length - 1;
    let chiSq = 0;
    for (let i = 0; i < pooled.obs.length; i++) {
      if (pooled.exp[i] > 0) chiSq += (pooled.obs[i] - pooled.exp[i]) ** 2 / pooled.exp[i];
    }
    // Assert χ² < df * 4 (conservative; approximately 0.001 critical for large df)
    assert.ok(chiSq < Math.max(df * 4, 20),
      `chi-square = ${chiSq.toFixed(2)}, threshold = ${Math.max(df * 4, 20)} (n=${n}, p=${p})`);
  }
});

test('sampleBinomial martingale: E[k\'|k] = k within 4×SE for several (k,N) pairs', () => {
  // Under WF: E[next_k | k] = k (allele count is a martingale)
  const nTrials = 1000;
  const cases = [{ k: 2, N: 10 }, { k: 5, N: 25 }, { k: 8, N: 20 }];
  for (const { k, N } of cases) {
    const M = 2 * N;
    const p = k / M;
    const rng = mulberry32(k * 100 + N);
    let sum = 0;
    for (let t = 0; t < nTrials; t++) sum += sampleBinomial(M, p, rng);
    const mean = sum / nTrials;
    // SE = sqrt(M·p·(1-p)) / sqrt(nTrials) = sqrt(k·(1-k/M)) / sqrt(nTrials)
    const se = Math.sqrt(k * (1 - k / M)) / Math.sqrt(nTrials);
    assert.ok(Math.abs(mean - k) < 4 * se,
      `martingale: k=${k}, N=${N}: mean=${mean.toFixed(3)}, expected=${k}, 4×SE=${(4 * se).toFixed(3)}`);
  }
});
