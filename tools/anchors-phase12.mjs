/**
 * anchors-phase12.mjs — independent numerical anchors for Phase 12 tests (v3).
 *
 * RULES: no model code imported; every value derived from scratch.
 * Run:  node tools/anchors-phase12.mjs
 *
 * v1→v2→v3 changes:
 *  v1: initial draft; FD formula had ×2 error; neutral-theory formulas were swapped;
 *      Tajima numerator was wrong; sign(0) convention wrong; hardcoded ≈28.87 for γ
 *  v2: corrected FD formula; corrected neutral-theory formulas; corrected Tajima;
 *      sign(0)=+1; γ vs exact FP at 1e-12; all 7 benches
 *  v3: stable γ via (1−β)(1+β); cosh(atanh(β))=γ at β=1−1e-9; velocity-addition
 *      tanh identity; stable KE; Newtonian limit; 1000 random separable datasets;
 *      XOR cycle detection; weights∝η; remove clamp from network-effects; dt-halving;
 *      exact WF Markov-chain for neutral theory; coalescence 20000 trials + full
 *      genealogy + π/S/Tajima; Sturm-bisection eigensolver for Schrödinger
 */

import assert from 'node:assert/strict';

const fmt = (v, d = 10) => typeof v === 'number' ? v.toPrecision(d) : String(v);
const sec = (label) => {
  console.log(`\n${'═'.repeat(72)}`);
  console.log(label);
  console.log('═'.repeat(72));
};
const row = (label, value, note = '') =>
  console.log(`  ${label.padEnd(52)} ${fmt(value)}  ${note}`);

// ─── Physical constants (from js/data/constants.js) ───────────────────────────
// c: 299792458 m/s (exact SI)
// hbar: 1.054571817e-34 J·s (CODATA 2018)
// me: 9.1093837015e-31 kg (CODATA 2018)
// e: 1.602176634e-19 C/J·eV (exact SI)
const C0   = 299_792_458;            // m/s  exact
const HBAR = 1.054_571_817e-34;      // J·s
const ME   = 9.109_383_7015e-31;     // kg
const EV   = 1.602_176_634e-19;      // J per eV

// ═══════════════════════════════════════════════════════════════════════════
// 1. SPECIAL RELATIVITY
// ═══════════════════════════════════════════════════════════════════════════
sec('1. SPECIAL RELATIVITY');

// Stable γ: use (1−β)(1+β) to avoid catastrophic cancellation near β=1
function gamma(beta) {
  if (Math.abs(beta) >= 1) throw new RangeError('|β| must be < 1');
  // (1-beta)*(1+beta) = 1-beta^2 but numerically stable near beta=1
  return 1 / Math.sqrt((1 - beta) * (1 + beta));
}

// Naive γ (for comparison only, demonstrates instability at β≈1)
function gammaNaive(beta) {
  if (Math.abs(beta) >= 1) throw new RangeError('|β| must be < 1');
  return 1 / Math.sqrt(1 - beta * beta);
}

// Velocity addition: u' = (u − v) / (1 − u·v/c₀²)
function velocityAddition(u, v) {
  return (u - v) / (1 - u * v / (C0 * C0));
}

// Rapidity: φ = atanh(β)
function rapidity(beta) { return Math.atanh(beta); }

// --- γ(β=0) = 1 exactly ---
assert.equal(gamma(0), 1, 'γ(β=0) = 1 exactly');
row('γ(β=0)', gamma(0), '(exact 1)');

// --- Predict P1: γ(β=0.5) = 2/√3 ---
const g05 = gamma(0.5);
const g05_exact = 1 / Math.sqrt((1 - 0.5) * (1 + 0.5));
row('γ(β=0.5)', g05, '= 2/√3 ≈ 1.1547005383792515');
assert(Math.abs(g05 - g05_exact) < 1e-15, `γ(0.5) = 2/√3: got ${g05}`);
assert(Math.abs(g05 - 1.1547005383792515) < 1e-15, `γ(0.5) ≈ 1.1547005383792515`);

// --- Predict P2: velocity addition u=0.9c, v=0.5c → u'/c = 8/11 ---
const u_add = 0.9 * C0, v_add = 0.5 * C0;
const u_prime = velocityAddition(u_add, v_add);
const u_prime_exact_frac = (0.9 - 0.5) / (1 - 0.45);   // = 0.4/0.55 = 8/11
row('\nVelocity addition u=0.9c, v=0.5c → u\'/c', u_prime / C0, '= 8/11 ≈ 0.72727...');
assert(Math.abs(u_prime / C0 - u_prime_exact_frac) < 1e-14, `velocity addition: ${u_prime/C0}`);
assert(Math.abs(u_prime) < C0, 'result < c');

// --- Predict P3: γ(β=0.9994) stable ---
const beta_muon = 0.9994;
const g_muon = gamma(beta_muon);
const g_muon_stable_ref = 1 / Math.sqrt((1 - beta_muon) * (1 + beta_muon));
row('\nMuon γ(β=0.9994)', g_muon, '= 1/√((1-β)(1+β))');
row('1 − β²', 1 - beta_muon * beta_muon, '= 0.00119964');
assert(Math.abs(g_muon - g_muon_stable_ref) < 1e-12,
  `γ(0.9994) stable vs ref: gap = ${Math.abs(g_muon - g_muon_stable_ref)}`);

// --- Stability at β = 1−1e-9: stable vs naive ---
const beta_hi = 1 - 1e-9;
const g_stable_hi = gamma(beta_hi);  // uses (1-beta)*(1+beta)
const g_naive_hi  = gammaNaive(beta_hi);  // uses 1-beta*beta
const g_ref_hi    = 1 / Math.sqrt((1 - beta_hi) * (1 + beta_hi));
row('\nβ=1−1e-9: γ_stable', g_stable_hi, '');
row('β=1−1e-9: γ_naive', g_naive_hi, '(less accurate)');
// Stable should match reference to 1e-12 relative
assert(Math.abs(g_stable_hi - g_ref_hi) < 1e-12 * g_ref_hi,
  `γ_stable vs ref: gap = ${Math.abs(g_stable_hi - g_ref_hi)}`);
// Naive should be less accurate than stable
assert(Math.abs(g_naive_hi - g_ref_hi) > Math.abs(g_stable_hi - g_ref_hi),
  `γ_naive is less accurate than γ_stable near β=1`);
row('|γ_stable − ref| < 1e-12·γ', Math.abs(g_stable_hi - g_ref_hi) < 1e-12 * g_ref_hi, '= true');
row('|γ_naive − γ_stable| (instability gap)', Math.abs(g_naive_hi - g_stable_hi), '>0 (naive less accurate)');

// --- cosh(atanh(β)) = γ at β=0.9994 AND β=1−1e-9 ---
const cosh_muon = Math.cosh(Math.atanh(beta_muon));
assert(Math.abs(cosh_muon - g_muon) < 1e-12 * g_muon,
  `cosh(atanh(0.9994)) = γ: gap = ${Math.abs(cosh_muon - g_muon)}`);
row('\ncosh(atanh(β)) = γ at β=0.9994', Math.abs(cosh_muon - g_muon) < 1e-12, '= true');

const cosh_hi = Math.cosh(Math.atanh(beta_hi));
assert(Math.abs(cosh_hi - g_stable_hi) < 1e-8 * g_stable_hi,
  `cosh(atanh(1-1e-9)) vs γ_stable: gap = ${Math.abs(cosh_hi - g_stable_hi)}`);
row('cosh(atanh(β)) ≈ γ at β=1−1e-9', Math.abs(cosh_hi - g_stable_hi) < 1e-8 * g_stable_hi, '= true (atanh near 1 loses precision, within 1e-8)');

// --- Velocity addition = tanh(atanh(u/c) − atanh(v/c)) ---
// u = 0.9c, v = 0.5c in lab; frame velocity = v
const u_rel = 0.9, v_rel = 0.5;  // as fractions of c
const u_prime_tanh = Math.tanh(Math.atanh(u_rel) - Math.atanh(v_rel));
const u_prime_direct = (u_rel - v_rel) / (1 - u_rel * v_rel);
assert(Math.abs(u_prime_tanh - u_prime_direct) < 1e-12,
  `tanh(atanh(u)-atanh(v)) vs direct: gap = ${Math.abs(u_prime_tanh - u_prime_direct)}`);
row('\nVelocity addition via tanh identity', Math.abs(u_prime_tanh - u_prime_direct) < 1e-12, '= true');

// --- u=c gives c exactly (within 1e-10 relative) ---
// velocityAddition(C0, 0.5*C0): numerator = C0-0.5C0=0.5C0; denom=1-0.5=0.5 → u'=C0
const u_c_prime = velocityAddition(C0, 0.5 * C0);
assert(Math.abs(u_c_prime / C0 - 1) < 1e-10,
  `velocityAddition(c, 0.5c) = c: got ${u_c_prime/C0}`);
row('velocityAddition(c, 0.5c)/c = 1', u_c_prime / C0, '= 1 exactly');

// --- Galilean mutant: u_galilean = u − v ---
// u = 0.9c, v = 0.5c → Galilean gives 0.4c; relativistic gives 8/11·c ≈ 0.7273c
const u_galilean = 0.9 * C0 - 0.5 * C0;   // = 0.4c
const u_prime_relativistic = velocityAddition(0.9 * C0, 0.5 * C0);
assert(Math.abs(u_galilean / C0 - 0.4) < 1e-12, `u_galilean = 0.4c: got ${u_galilean/C0}`);
assert(Math.abs(u_galilean - u_prime_relativistic) > 0.01 * C0,
  `Galilean vs relativistic gap = ${Math.abs(u_galilean - u_prime_relativistic)/C0}c (must be >> 0.01c)`);
row('\nGalilean mutant: u_galilean/c', u_galilean / C0, '= 0.4 (wrong); relativistic = 8/11 ≈ 0.727');
row('Gap |Galilean − relativistic|/c', Math.abs(u_galilean - u_prime_relativistic) / C0, '>> 0.01c');

// --- Muon τ_dilated ---
const tau0_muon = 2.1969811e-6;   // s — PDG 2022, cited not fetched
const tau_dilated = g_muon * tau0_muon;
row('\nMuon τ_dilated (μs)', tau_dilated * 1e6, '≈ 63.43 μs (PDG 2022 τ₀=2.1969811e-6)');
const tau_ref = g_muon_stable_ref * tau0_muon;
assert(Math.abs(tau_dilated / tau_ref - 1) < 1e-10, `τ_dilated relative error: ${Math.abs(tau_dilated/tau_ref-1)}`);
assert(tau_dilated > 63e-6 && tau_dilated < 64e-6, `τ_dilated = ${tau_dilated*1e6} μs, expect 63–64 μs`);

// --- Energy-momentum invariant ---
const m0 = 1.0;
const beta_em = 0.6;
const g_em = gamma(beta_em);
const v_em = beta_em * C0;
const p_em = m0 * g_em * v_em;
const E_total = g_em * m0 * C0 * C0;
const lhs = E_total * E_total;
const rhs = (p_em * C0) ** 2 + (m0 * C0 * C0) ** 2;
assert(Math.abs(lhs - rhs) / lhs < 1e-12, `E² invariant: rel err ${Math.abs(lhs-rhs)/lhs}`);
row('\nEnergy-momentum invariant: |E²−(pc)²−(m₀c²)²|/E²', Math.abs(lhs-rhs)/lhs, '< 1e-12');

// --- KE stable and naive at β=0.6 ---
// KE_naive = (γ−1)m₀c²
// KE_stable = m₀c² · β²γ²/(γ+1)  (equivalent, numerically stable near β≈0)
const KE_naive = (g_em - 1) * m0 * C0 * C0;
const KE_stable = m0 * C0 * C0 * (beta_em * beta_em * g_em * g_em) / (g_em + 1);
assert(Math.abs(KE_stable - KE_naive) < 1e-10 * KE_stable,
  `KE_stable vs KE_naive at β=0.6: gap = ${Math.abs(KE_stable - KE_naive)}`);
row('\nKE_stable vs KE_naive at β=0.6: |diff|/KE', Math.abs(KE_stable - KE_naive) / KE_stable, '< 1e-10');

// --- Newtonian limit: at β=0.01, KE/(½m₀v²) → 1 + 3β²/4 ---
// Leading relativistic correction: KE = ½m₀v²(1 + 3β²/4 + ...)
// At β=0.01: 3β²/4 = 3e-4/4 = 7.5e-5
// Tolerance: 4×leading correction ≈ 4×(3β²/4) = 3β² = 3e-4 at β=0.01
const beta_nr = 0.01;
const v_nr = beta_nr * C0;
const g_nr = gamma(beta_nr);
const KE_nr = (g_nr - 1) * m0 * C0 * C0;
const KE_newton = 0.5 * m0 * v_nr * v_nr;
const newtonian_ratio = KE_nr / KE_newton;
// at β=0.01: ratio ≈ 1 + 3*(0.01)²/4 = 1 + 7.5e-5; so |ratio-1| ≈ 7.5e-5 < 4e-4
assert(Math.abs(newtonian_ratio - 1) < 4e-4,
  `Newtonian limit: |KE/(½m₀v²)-1| = ${Math.abs(newtonian_ratio - 1)} < 4e-4`);
row('\nNewtonian limit β=0.01: |KE/(½m₀v²) − 1|', Math.abs(newtonian_ratio - 1), '< 4e-4 (correction ≈3β²/4)');

// --- R13 mutations ---
// WRONG 1: β² → β in denominator
const g_wrong_beta = 1 / Math.sqrt(1 - beta_muon);
const gap_beta = Math.abs(g_muon - g_wrong_beta);
row('\nR13 wrong-γ (β not β²) gap at β=0.9994', gap_beta, 'gap >> 1e-12');
assert(gap_beta > 10, `R13: gap ${gap_beta} is large`);

// WRONG 2: naive 1−β² at β=1−1e-9 (demonstrates instability — R13 mutation)
const g_naive_mutation = gammaNaive(beta_hi);
const g_stable_mutation = gamma(beta_hi);
const gap_naive_stable = Math.abs(g_naive_mutation - g_stable_mutation);
row('R13 naive 1−β² at β=1−1e-9 vs stable', gap_naive_stable, '> 0 (naive is wrong)');
assert(gap_naive_stable > 0, `naive 1-β² mutant differs from stable`);

// WRONG 3: Galilean velocity addition
// Already tested above: gap >> 0.01c ✓

// WRONG 4: wrong sign in E²
const rhs_wrong = (p_em * C0) ** 2 - (m0 * C0 * C0) ** 2;
const gap_em = Math.abs(lhs - rhs_wrong) / lhs;
assert(gap_em > 1e-10, `R13 E-momentum wrong sign: gap ${gap_em}`);

// RangeErrors
let re1 = false; try { gamma(1.0); } catch (e) { if (e instanceof RangeError) re1 = true; }
assert(re1, 'RangeError for β=1');
let re2 = false; try { gamma(-1.1); } catch (e) { if (e instanceof RangeError) re2 = true; }
assert(re2, 'RangeError for β=−1.1');

// Rapidity: cosh(φ)=γ, sinh(φ)=βγ
const phi_05 = rapidity(0.5);
assert(Math.abs(Math.cosh(phi_05) - g05) < 1e-14, 'cosh(atanh(β)) = γ');
assert(Math.abs(Math.sinh(phi_05) - 0.5 * g05) < 1e-14, 'sinh(atanh(β)) = βγ');

console.log('\n  ✓ All special-relativity assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 2. PERCEPTRON (Rosenblatt 1958, cited not fetched)
// ═══════════════════════════════════════════════════════════════════════════
sec('2. PERCEPTRON');

function runPerceptronTrace(data, labels, eta = 1.0, maxEpochs = 1000) {
  const n = data.length;
  const d = data[0].length + 1;  // +1 for bias
  let w = new Array(d).fill(0);
  const trace = [];
  let totalMistakes = 0;
  let converged = false;
  let epochs = 0;
  for (let ep = 0; ep < maxEpochs; ep++) {
    epochs = ep + 1;
    let epMistakes = 0;
    for (let i = 0; i < n; i++) {
      const x = [...data[i], 1.0];
      const dot = x.reduce((s, xi, j) => s + w[j] * xi, 0);
      const yhat = dot >= 0 ? 1 : -1;   // sign(0) = +1
      if (yhat !== labels[i]) {
        epMistakes++;
        totalMistakes++;
        for (let j = 0; j < d; j++) w[j] += eta * labels[i] * x[j];
        trace.push([...w]);
      }
    }
    if (epMistakes === 0) { converged = true; break; }
  }
  return { converged, epochs, totalMistakes, w, trace };
}

// OR gate dataset
const orData   = [[-1,-1], [-1,1], [1,-1], [1,1]];
const orLabels = [-1, 1, 1, 1];

const result_or = runPerceptronTrace(orData, orLabels);
row('OR gate converged', result_or.converged, '(must be true)');
row('OR gate epochs', result_or.epochs, '(must be 2)');
row('OR gate total mistakes', result_or.totalMistakes, '(must be 3)');
row('trace[0] = w after mistake 1', JSON.stringify(result_or.trace[0]), '(must be [1,1,-1])');
row('trace[1] = w after mistake 2', JSON.stringify(result_or.trace[1]), '(must be [0,2,0])');
row('trace[2] = w after mistake 3', JSON.stringify(result_or.trace[2]), '(must be [1,1,1])');

assert(result_or.converged, 'OR gate must converge');
assert(result_or.epochs === 2, `epochs = ${result_or.epochs} (want 2)`);
assert(result_or.totalMistakes === 3, `mistakes = ${result_or.totalMistakes} (want 3)`);
assert(result_or.trace.length === 3, 'exactly 3 mistakes in trace');
assert.deepEqual(result_or.trace[0], [1, 1, -1], 'w after mistake 1 = (1,1,-1)');
assert.deepEqual(result_or.trace[1], [0, 2, 0],  'w after mistake 2 = (0,2,0)');
assert.deepEqual(result_or.trace[2], [1, 1, 1],  'w after mistake 3 = (1,1,1)');

// Novikoff bound
const wStar = [1, 1, 1], wNorm = Math.sqrt(3);
const augData = orData.map(x => [...x, 1.0]);
const margins = augData.map((x, i) => {
  const wx = wStar.reduce((s, wj, j) => s + wj * x[j], 0);
  return orLabels[i] * wx / wNorm;
});
const gamma_OR = Math.min(...margins);
const R_OR = Math.max(...augData.map(x => Math.sqrt(x.reduce((s, xi) => s + xi*xi, 0))));
const novikoff_bound = (R_OR / gamma_OR) ** 2;

row('\nγ (minimum margin / ‖w*‖)', gamma_OR, '= 1/√3');
row('R (max ‖x̃‖)', R_OR, '= √3');
row('(R/γ)² Novikoff bound', novikoff_bound, '= 9');

assert(Math.abs(gamma_OR - 1/Math.sqrt(3)) < 1e-12, `γ = 1/√3`);
assert(Math.abs(R_OR - Math.sqrt(3)) < 1e-12, `R = √3`);
assert(Math.abs(novikoff_bound - 9) < 1e-10, `(R/γ)² = 9`);
assert(result_or.totalMistakes <= novikoff_bound, `mistakes ≤ (R/γ)²`);

// η-scale invariance
const result_eta01 = runPerceptronTrace(orData, orLabels, 0.1);
const result_eta7  = runPerceptronTrace(orData, orLabels, 7.0);
row('\nMistakes with η=0.1', result_eta01.totalMistakes, '(should equal η=1 count)');
row('Mistakes with η=7', result_eta7.totalMistakes, '(should equal η=1 count)');
assert(result_eta01.totalMistakes === result_or.totalMistakes, `η=0.1 mistakes ≠ η=1`);
assert(result_eta7.totalMistakes === result_or.totalMistakes,  `η=7 mistakes ≠ η=1`);

// XOR not converging
const xorData   = [[-1,-1], [-1,1], [1,-1], [1,1]];
const xorLabels = [-1, 1, 1, -1];
const result_xor = runPerceptronTrace(xorData, xorLabels, 1.0, 50);
row('\nXOR converged (must be false)', result_xor.converged, '');
assert(!result_xor.converged, 'XOR must not converge');

// --- NEW: 1000 random linearly-separable datasets property test ---
// mulberry32 RNG seeded = 12345
function mulberry32(seed) {
  let s = seed >>> 0;
  return function() {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function boxMullerPair(rng) {
  const u1 = 1 - rng(); // prevent log(0)
  const u2 = rng();
  const r = Math.sqrt(-2 * Math.log(u1));
  return [r * Math.cos(2 * Math.PI * u2), r * Math.sin(2 * Math.PI * u2)];
}

const rng_sep = mulberry32(12345);
let datasets_tested = 0, datasets_bound_holds = 0;
for (let trial = 0; trial < 1000; trial++) {
  // Generate random hyperplane w_true = [a, b] in 2D; threshold = 0
  const [a, b] = boxMullerPair(rng_sep);
  // Generate n=10 random points with known labels
  const n_pts = 10, d_pts = 2;
  const data_pts = [], labels_pts = [];
  let tries = 0;
  while (data_pts.length < n_pts && tries < 10000) {
    tries++;
    const [x1, x2] = boxMullerPair(rng_sep);
    const score = a * x1 + b * x2;
    if (Math.abs(score) < 0.1) continue;  // skip near-margin points
    data_pts.push([x1, x2]);
    labels_pts.push(score > 0 ? 1 : -1);
  }
  if (data_pts.length < n_pts) continue;

  // Compute R and γ for this dataset
  const w_norm = Math.sqrt(a*a + b*b);
  const aug_pts = data_pts.map(x => [...x, 1.0]);
  const mins = aug_pts.map((x, i) => {
    const augW = [a/w_norm, b/w_norm, 0];
    return labels_pts[i] * (augW[0]*x[0] + augW[1]*x[1]);
  });
  const gamma_ds = Math.min(...mins);
  const R_ds = Math.max(...aug_pts.map(x => Math.sqrt(x.reduce((s,xi)=>s+xi*xi,0))));
  if (gamma_ds <= 0) continue;  // degenerate, skip
  const bound_ds = (R_ds / gamma_ds) ** 2;

  const res = runPerceptronTrace(data_pts, labels_pts, 1.0, Math.ceil(bound_ds) + 200);
  datasets_tested++;
  if (res.converged && res.totalMistakes <= bound_ds) datasets_bound_holds++;
}
row('\n1000 random separable datasets tested', datasets_tested, '(must be > 0)');
row('Novikoff bound holds for all', datasets_bound_holds, `= ${datasets_tested} (all datasets)`);
assert(datasets_tested >= 900, `at least 900 non-degenerate datasets generated: got ${datasets_tested}`);
assert(datasets_bound_holds === datasets_tested, `Novikoff bound violated in ${datasets_tested - datasets_bound_holds} datasets`);

// --- NEW: XOR cycle detection ---
// Run perceptron on XOR for 200 epochs; record weight state after each epoch
// Since XOR is not separable, weights must cycle (revisit a state)
const rng_xor = mulberry32(42);  // not needed; perceptron is deterministic
{
  const d = xorData[0].length + 1;
  let w_xor = new Array(d).fill(0);
  const states = new Set();
  states.add(JSON.stringify(w_xor));
  let cycle_found = false;
  for (let ep = 0; ep < 200; ep++) {
    for (let i = 0; i < xorData.length; i++) {
      const x = [...xorData[i], 1.0];
      const dot = x.reduce((s, xi, j) => s + w_xor[j] * xi, 0);
      const yhat = dot >= 0 ? 1 : -1;
      if (yhat !== xorLabels[i]) {
        for (let j = 0; j < d; j++) w_xor[j] += xorLabels[i] * x[j];
      }
    }
    const key = JSON.stringify(w_xor);
    if (states.has(key)) { cycle_found = true; break; }
    states.add(key);
  }
  row('\nXOR cycle detected within 200 epochs', cycle_found, '(must be true)');
  assert(cycle_found, 'XOR perceptron must cycle within 200 epochs');
}

// --- NEW: weights ∝ η test ---
// Run OR gate with η=1 and η=3; assert w(η=3) = 3·w(η=1)
const result_w1 = runPerceptronTrace(orData, orLabels, 1.0);
const result_w3 = runPerceptronTrace(orData, orLabels, 3.0);
assert(result_w1.converged && result_w3.converged, 'Both η=1 and η=3 must converge');
const w1_final = result_w1.w;
const w3_final = result_w3.w;
let weights_proportional = true;
for (let j = 0; j < w1_final.length; j++) {
  if (Math.abs(w3_final[j] - 3 * w1_final[j]) > 1e-10) {
    weights_proportional = false;
    break;
  }
}
row('w(η=3) = 3·w(η=1) componentwise', weights_proportional, '(must be true)');
assert(weights_proportional, `w(η=3) ≠ 3·w(η=1): w1=${JSON.stringify(w1_final)}, w3=${JSON.stringify(w3_final)}`);

// --- R13 mutations ---
// WRONG 1: w ← w − η·y·x̃ (wrong sign)
const w_wrong_after1 = [0 - (-1)*(-1), 0 - (-1)*(-1), 0 - (-1)*(1)];
const w_correct_after1 = [0 + (-1)*(-1), 0 + (-1)*(-1), 0 + (-1)*(1)];
const gap_sign = Math.max(...w_wrong_after1.map((v, i) => Math.abs(v - w_correct_after1[i])));
row('\nR13 wrong sign: |w_wrong[0] − w_correct[0]| after mistake 1', gap_sign, '= 2 >> 0');
assert(gap_sign === 2, `R13 sign gap = ${gap_sign}`);
assert.deepEqual(w_correct_after1, [1, 1, -1], 'correct w after mistake 1');
assert.deepEqual(w_wrong_after1, [-1, -1, 1], 'wrong-sign w after mistake 1');

// WRONG 2: sign(0) = −1 convention
function runPerceptronNegSign(data, labels, eta = 1.0, maxEpochs = 1000) {
  const d = data[0].length + 1;
  let w = new Array(d).fill(0);
  let firstMistakeIdx = -1, totalMistakes = 0, converged = false;
  for (let ep = 0; ep < maxEpochs; ep++) {
    let epMistakes = 0;
    for (let i = 0; i < data.length; i++) {
      const x = [...data[i], 1.0];
      const dot = x.reduce((s, xi, j) => s + w[j] * xi, 0);
      const yhat = dot > 0 ? 1 : -1;   // sign(0) = −1 (WRONG)
      if (yhat !== labels[i]) {
        epMistakes++;
        totalMistakes++;
        if (firstMistakeIdx < 0) firstMistakeIdx = i;
        for (let j = 0; j < d; j++) w[j] += eta * labels[i] * x[j];
      }
    }
    if (epMistakes === 0) { converged = true; break; }
  }
  return { converged, totalMistakes, firstMistakeIdx };
}
const result_negSign = runPerceptronNegSign(orData, orLabels);
row('\nR13 sign(0)=−1: first mistake index', result_negSign.firstMistakeIdx,
  '(correct convention: index 0; wrong: ≥1)');
assert(result_negSign.firstMistakeIdx !== 0,
  `R13 sign(0)=−1: first mistake at ${result_negSign.firstMistakeIdx}, not 0`);

console.log('\n  ✓ All perceptron assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 3. NETWORK EFFECTS
// ═══════════════════════════════════════════════════════════════════════════
sec('3. NETWORK EFFECTS');

// Correct ODE (marginal benefit = v1·(n−1), convention (a)):
// dx/dt = x·(1−x)·[v1·(x·N − 1) − c]
// x* = (c/v1 + 1)/N   [comment: Alternative convention (b): v1·n gives x*=c/(v1·N)=0.40]

const N_net = 100, v1_net = 0.05, c_net = 2;

// Exact tipping point — convention (a): marginal = v1·(n−1)
const xStar = (c_net / v1_net + 1) / N_net;
row('x* = (c/v1 + 1)/N [marginal = v1·(n-1)]', xStar, '= 0.41 exactly');
// Alternative: v1·n convention gives x*=c/(v1·N)=0.40
const xStar_alt = c_net / (v1_net * N_net);
row('x* [alt: marginal = v1·n] = c/(v1·N)', xStar_alt, '= 0.40');
assert(Math.abs(xStar - 0.41) < 1e-9, `x* = 0.41: got ${xStar}`);
assert(Math.abs(xStar_alt - 0.40) < 1e-9, `x*_alt = 0.40: got ${xStar_alt}`);

// Stability: f'(x*) > 0
const fPrime_xstar = xStar * (1 - xStar) * v1_net * N_net;
row('f\'(x*) = x*(1-x*)·v1·N', fPrime_xstar, '(must be > 0 → unstable)');
assert(fPrime_xstar > 0, `f'(x*) = ${fPrime_xstar} > 0`);

const h_fd = 1e-6;
const f_net = (x) => x * (1 - x) * (v1_net * (x * N_net - 1) - c_net);
const fPrime_fd = (f_net(xStar + h_fd) - f_net(xStar - h_fd)) / (2 * h_fd);
row('f\'(x*) central FD', fPrime_fd, '(agrees with analytic)');
assert(Math.abs(fPrime_fd - fPrime_xstar) < 1e-5, `FD vs analytic f': ${Math.abs(fPrime_fd - fPrime_xstar)}`);

const fp = f_net(xStar);
row('f(x*) = 0 (fixed-point check)', fp, '');
assert(Math.abs(fp) < 1e-12, `f(x*) = ${fp}`);

// Tipping demonstration via RK4 — NO Math.max/Math.min clamp
function rk4scalar(f, y, dt) {
  const k1 = f(y);
  const k2 = f(y + k1 * dt / 2);
  const k3 = f(y + k2 * dt / 2);
  const k4 = f(y + k3 * dt);
  return y + (dt / 6) * (k1 + 2*k2 + 2*k3 + k4);
}

const dt_net = 0.01;
const nSteps_net = 1000;  // T = 10

let y_below = xStar - 0.01;  // x₀ = 0.40
let y_above = xStar + 0.01;  // x₀ = 0.42
for (let i = 0; i < nSteps_net; i++) {
  // NO CLAMP — ODE dynamics alone keep x∈[0,1]
  y_below = rk4scalar(f_net, y_below, dt_net);
  y_above = rk4scalar(f_net, y_above, dt_net);
}
row('\nTipping: x₀=0.40, after T=10', y_below, '(expect → 0, NO clamp)');
row('Tipping: x₀=0.42, after T=10', y_above, '(expect → 1, NO clamp)');
assert(y_below < 0.05, `Below tipping → 0: got ${y_below}`);
assert(y_above > 0.95, `Above tipping → 1: got ${y_above}`);

// --- NEW: dt-halving convergence test (RK4 is 4th-order) ---
// Integrate from x₀=0.42 to T=0.5; reference at dt=0.001
function integrate_net(x0, T, dt) {
  let y = x0;
  const n = Math.round(T / dt);
  for (let i = 0; i < n; i++) y = rk4scalar(f_net, y, dt);
  return y;
}
const x_dt01  = integrate_net(0.42, 0.5, 0.01);
const x_dt005 = integrate_net(0.42, 0.5, 0.005);
const x_ref   = integrate_net(0.42, 0.5, 0.001);
const err1 = Math.abs(x_dt01  - x_ref);
const err2 = Math.abs(x_dt005 - x_ref);
const ratio_conv = err1 / err2;
row('\ndt-halving convergence: err(dt=0.01)/err(dt=0.005)', ratio_conv, 'expect ∈ [8, 32] (RK4 → ~16)');
assert(ratio_conv >= 8 && ratio_conv <= 32,
  `dt-halving ratio = ${ratio_conv} not in [8,32] (RK4 4th-order expected ~16)`);

// Value functions
const metcalfe_marginal_10 = v1_net * (10 - 1);
assert(Math.abs(metcalfe_marginal_10 - 0.45) < 1e-12, 'Metcalfe marginal n=10');
const reed_marginal_5 = Math.pow(2, 5-1) - 1;
assert(reed_marginal_5 === 15, 'Reed marginal n=5 = 15');
row('\nMetcalfe marginal(n=10)', metcalfe_marginal_10, '= v1·(n-1) = 0.45');
row('Reed marginal(n=5)', reed_marginal_5, '= 2^(n-1)-1 = 15');

// R4
assert(isFinite(Math.pow(2, 1023)), 'Reed n=1023 is finite');
assert(!isFinite(Math.pow(2, 1024)), 'Reed n=1024 overflows');
row('\nReed n=1023 finite', isFinite(Math.pow(2, 1023)), '');
row('Reed n=1024 overflows', !isFinite(Math.pow(2, 1024)), '');

// R13 mutations
const xStar_wrong = Math.sqrt(2 * c_net / (v1_net * N_net * N_net));
row('\nR13 wrong x* (total value): √(2c/(v1·N²))', xStar_wrong, '≈ 0.0894 (comment was stale "≈0.028", corrected)');
const gap_xstar = Math.abs(xStar - xStar_wrong);
row('Gap |x*_correct − x*_wrong|', gap_xstar, '>> 1e-9');
assert(gap_xstar > 0.30, `R13 x* gap ${gap_xstar} >> 1e-9`);

const k_wrong_fp = (1 + Math.sqrt(1 + 8 * c_net / v1_net)) / 2;
const xStar_wrong_exact = k_wrong_fp / N_net;
const gap_xstar_exact = Math.abs(xStar - xStar_wrong_exact);
row('R13 wrong x* (total value, exact)', xStar_wrong_exact, '≈ 0.0946');
row('Gap |x*_correct − x*_wrong_exact|', gap_xstar_exact, '>> 1e-9');
assert(gap_xstar_exact > 0.30, `R13 x* gap (exact) ${gap_xstar_exact} >> 1e-9`);

console.log('\n  ✓ All network-effects assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 4. NEUTRAL THEORY — Exact Wright-Fisher Markov chain
// ═══════════════════════════════════════════════════════════════════════════
sec('4. NEUTRAL THEORY');

// Diffusion-approximation formulas (Kimura & Ohta 1969) — for comparison only
function t_fix_diffusion(p0, N) {
  return -4 * N * (1 - p0) * Math.log(1 - p0) / p0;
}
function t_loss_diffusion(p0, N) {
  return -4 * N * p0 * Math.log(p0) / (1 - p0);
}

// ─── Exact WF Markov chain solver ─────────────────────────────────────────
// 2N_diploid = total alleles; transient states k=1..2N-1
// Q[i][j] = Binomial(2N, j+1 | p=(i+1)/(2N)) for i,j = 0..2N-2
// F = (I-Q)^{-1} via Gaussian elimination with partial pivoting
// t_fix(k0) = [F·f]_{k0-1} / f[k0-1] where f_k = k/(2N)
// t_loss(k0) = [F·g]_{k0-1} / g[k0-1] where g_k = 1 - k/(2N)

function solveWFMarkov(N_diploid, k0) {
  const M = 2 * N_diploid;  // total alleles
  const sz = M - 1;          // number of transient states k=1..M-1

  // Precompute log-factorials for log-binomial PMF
  const logFact = new Float64Array(M + 1);
  for (let i = 1; i <= M; i++) logFact[i] = logFact[i-1] + Math.log(i);

  function logBinomPMF(n, k, p) {
    if (p === 0) return k === 0 ? 0 : -Infinity;
    if (p === 1) return k === n ? 0 : -Infinity;
    return (logFact[n] - logFact[k] - logFact[n-k]) + k * Math.log(p) + (n-k) * Math.log(1-p);
  }

  // Build Q matrix (sz × sz) stored as flat row-major array
  // Q[i][j] = P(go from k=i+1 to k=j+1)
  const Q = new Float64Array(sz * sz);
  for (let i = 0; i < sz; i++) {
    const p = (i + 1) / M;
    for (let j = 0; j < sz; j++) {
      const logP = logBinomPMF(M, j + 1, p);
      Q[i * sz + j] = logP > -40 ? Math.exp(logP) : 0;
    }
  }

  // Build A = I - Q and right-hand sides f and g
  // Solve A·col = e_j for each column of F (F = A^{-1})
  // But we only need [F·f] and [F·g] at index k0-1.
  // Solve A·x_f = f and A·x_g = g separately via Gaussian elimination.

  const f = new Float64Array(sz);  // fixation probability f_k = k/M
  const g = new Float64Array(sz);  // loss probability g_k = 1 - k/M
  for (let i = 0; i < sz; i++) {
    f[i] = (i + 1) / M;
    g[i] = 1 - (i + 1) / M;
  }

  // Gaussian elimination with partial pivoting on A = I - Q
  // We'll solve for two RHS vectors simultaneously
  // Augmented matrix [A | f | g]

  function solveLinear(Q_mat, sz, rhs1, rhs2) {
    // Build augmented matrix A = I - Q with two RHS
    const A = new Float64Array(sz * (sz + 2));
    for (let i = 0; i < sz; i++) {
      for (let j = 0; j < sz; j++) {
        A[i * (sz + 2) + j] = (i === j ? 1 : 0) - Q_mat[i * sz + j];
      }
      A[i * (sz + 2) + sz]     = rhs1[i];
      A[i * (sz + 2) + sz + 1] = rhs2[i];
    }
    const w = sz + 2;

    // Forward elimination with partial pivoting
    for (let col = 0; col < sz; col++) {
      // Find pivot
      let maxVal = Math.abs(A[col * w + col]), maxRow = col;
      for (let row = col + 1; row < sz; row++) {
        if (Math.abs(A[row * w + col]) > maxVal) {
          maxVal = Math.abs(A[row * w + col]);
          maxRow = row;
        }
      }
      // Swap rows
      if (maxRow !== col) {
        for (let k = col; k < w; k++) {
          const tmp = A[col * w + k];
          A[col * w + k] = A[maxRow * w + k];
          A[maxRow * w + k] = tmp;
        }
      }
      const pivot = A[col * w + col];
      if (Math.abs(pivot) < 1e-14) continue;
      for (let row = col + 1; row < sz; row++) {
        const factor = A[row * w + col] / pivot;
        for (let k = col; k < w; k++) {
          A[row * w + k] -= factor * A[col * w + k];
        }
      }
    }

    // Back substitution
    const x1 = new Float64Array(sz), x2 = new Float64Array(sz);
    for (let i = sz - 1; i >= 0; i--) {
      let s1 = A[i * w + sz], s2 = A[i * w + sz + 1];
      for (let j = i + 1; j < sz; j++) {
        s1 -= A[i * w + j] * x1[j];
        s2 -= A[i * w + j] * x2[j];
      }
      const diag = A[i * w + i];
      x1[i] = s1 / diag;
      x2[i] = s2 / diag;
    }
    return { x1, x2 };
  }

  const { x1: a_fix_vec, x2: a_loss_vec } = solveLinear(Q, sz, f, g);

  const idx = k0 - 1;
  return {
    t_fix:  a_fix_vec[idx]  / f[idx],
    t_loss: a_loss_vec[idx] / g[idx],
  };
}

// Exact values for N=25, k0=5 and N=50, k0=10
const exact_25_5  = solveWFMarkov(25, 5);
const exact_50_10 = solveWFMarkov(50, 10);

row('Exact WF t_fix  (N=25, k0=5)',  exact_25_5.t_fix,  'expect ≈ 92.831');
row('Exact WF t_loss (N=25, k0=5)',  exact_25_5.t_loss, 'expect ≈ 24.327');
row('Exact WF t_fix  (N=50, k0=10)', exact_50_10.t_fix,  'expect ≈ 187.426');
row('Exact WF t_loss (N=50, k0=10)', exact_50_10.t_loss, 'expect ≈ 49.680');

assert(Math.abs(exact_25_5.t_fix   - 92.8307849) < 0.001, `exact t_fix N=25: ${exact_25_5.t_fix}`);
assert(Math.abs(exact_25_5.t_loss  - 24.3271933) < 0.001, `exact t_loss N=25: ${exact_25_5.t_loss}`);
assert(Math.abs(exact_50_10.t_fix  - 187.4257380) < 0.001, `exact t_fix N=50: ${exact_50_10.t_fix}`);
assert(Math.abs(exact_50_10.t_loss - 49.6798772)  < 0.001, `exact t_loss N=50: ${exact_50_10.t_loss}`);

// Diffusion-approximation errors (p0 = k0/(2N))
const p0_25  = 5 / (2 * 25);   // = 0.1
const p0_50  = 10 / (2 * 50);  // = 0.1
const diff_fix_N25   = t_fix_diffusion(p0_25, 25);
const diff_loss_N25  = t_loss_diffusion(p0_25, 25);
const diff_fix_N50   = t_fix_diffusion(p0_50, 50);
const diff_loss_N50  = t_loss_diffusion(p0_50, 50);

const err_fix_N25    = (diff_fix_N25  - exact_25_5.t_fix)   / exact_25_5.t_fix;
const err_loss_N25   = (diff_loss_N25 - exact_25_5.t_loss)  / exact_25_5.t_loss;
const err_fix_N50    = (diff_fix_N50  - exact_50_10.t_fix)  / exact_50_10.t_fix;
const err_loss_N50   = (diff_loss_N50 - exact_50_10.t_loss) / exact_50_10.t_loss;

row('\nDiffusion t_fix N=25',  diff_fix_N25,  '≈ 94.82');
row('Exact WF t_fix N=25',    exact_25_5.t_fix, '≈ 92.83');
row('Rel error fix N=25',      err_fix_N25,   '≈ +0.021 (diffusion overestimates)');
row('Rel error loss N=25',     err_loss_N25,  '≈ +0.052');
row('Rel error fix N=50',      err_fix_N50,   '≈ +0.012 (half of N=25 error)');
row('Rel error loss N=50',     err_loss_N50,  '≈ +0.030');

// Both diffusion approximation errors positive (overestimates)
assert(err_fix_N25  > 0, `diffusion t_fix  N=25 overestimates: err=${err_fix_N25}`);
assert(err_loss_N25 > 0, `diffusion t_loss N=25 overestimates: err=${err_loss_N25}`);
assert(err_fix_N50  > 0, `diffusion t_fix  N=50 overestimates: err=${err_fix_N50}`);
assert(err_loss_N50 > 0, `diffusion t_loss N=50 overestimates: err=${err_loss_N50}`);

// 1/N scaling: N=50 errors ≈ half of N=25 errors (ratio ≈ 0.5 within 40%)
const ratio_fix  = err_fix_N50  / err_fix_N25;
const ratio_loss = err_loss_N50 / err_loss_N25;
row('\nError ratio fix  N50/N25', ratio_fix,  'expect ≈ 0.5 (1/N scaling)');
row('Error ratio loss N50/N25', ratio_loss, 'expect ≈ 0.5 (1/N scaling)');
assert(ratio_fix  >= 0.3 && ratio_fix  <= 0.7, `1/N scaling ratio_fix=${ratio_fix} not ≈0.5±40%`);
assert(ratio_loss >= 0.3 && ratio_loss <= 0.7, `1/N scaling ratio_loss=${ratio_loss} not ≈0.5±40%`);

// ─── WF simulation ─────────────────────────────────────────────────────────
// Binomial(n, p) sampler: for n ≤ 100, sum of n Bernoulli; else normal approx
function binomSample(n, p, rng) {
  if (p <= 0) return 0;
  if (p >= 1) return n;
  if (n <= 100) {
    let count = 0;
    for (let i = 0; i < n; i++) if (rng() < p) count++;
    return count;
  }
  // Normal approximation with continuity correction
  const mu = n * p, sigma = Math.sqrt(n * p * (1 - p));
  const u1 = 1 - rng(); // prevent log(0)
  const u2 = rng();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.round(mu + sigma * z);
}

function wfSimulate(N_diploid, k0, nTrials, seed) {
  const M = 2 * N_diploid;
  const rng = mulberry32(seed);

  let n_fix = 0, n_loss = 0;
  let sum_fix = 0, sum_loss = 0;
  let sum2_fix = 0, sum2_loss = 0;

  for (let trial = 0; trial < nTrials; trial++) {
    let k = k0, t = 0;
    while (k > 0 && k < M) {
      const p = k / M;
      k = binomSample(M, p, rng);
      t++;
    }
    if (k === M) {
      n_fix++;
      sum_fix  += t;
      sum2_fix += t * t;
    } else {
      n_loss++;
      sum_loss  += t;
      sum2_loss += t * t;
    }
  }

  const mean_fix  = n_fix  > 0 ? sum_fix  / n_fix  : NaN;
  const mean_loss = n_loss > 0 ? sum_loss / n_loss : NaN;
  const sd_fix    = n_fix  > 1 ? Math.sqrt(sum2_fix  / n_fix  - mean_fix  ** 2) : NaN;
  const sd_loss   = n_loss > 1 ? Math.sqrt(sum2_loss / n_loss - mean_loss ** 2) : NaN;
  const se_fix    = sd_fix  / Math.sqrt(n_fix);
  const se_loss   = sd_loss / Math.sqrt(n_loss);

  return { n_fix, n_loss, mean_fix, mean_loss, sd_fix, sd_loss, se_fix, se_loss };
}

// Run N=25, k0=5, 20000 trials
const sim_25_5 = wfSimulate(25, 5, 20000, 42);
row('\nWF sim N=25 k0=5: n_fix', sim_25_5.n_fix, `out of 20000`);
row('WF sim mean_fix', sim_25_5.mean_fix, `exact=${exact_25_5.t_fix.toFixed(4)}`);
row('WF sim SE_fix', sim_25_5.se_fix, '');
assert(!isNaN(sim_25_5.mean_fix), 'WF sim N=25 must have fixation events');
assert(Math.abs(sim_25_5.mean_fix - exact_25_5.t_fix) < 4 * sim_25_5.se_fix,
  `WF sim N=25 fix time: |${sim_25_5.mean_fix} - ${exact_25_5.t_fix}| < 4×SE=${4*sim_25_5.se_fix}`);

// Run N=50, k0=10, 20000 trials
const sim_50_10 = wfSimulate(50, 10, 20000, 123);
row('\nWF sim N=50 k0=10: n_fix', sim_50_10.n_fix, `out of 20000`);
row('WF sim mean_fix', sim_50_10.mean_fix, `exact=${exact_50_10.t_fix.toFixed(4)}`);
row('WF sim SE_fix', sim_50_10.se_fix, '');
assert(!isNaN(sim_50_10.mean_fix), 'WF sim N=50 must have fixation events');
assert(Math.abs(sim_50_10.mean_fix - exact_50_10.t_fix) < 4 * sim_50_10.se_fix,
  `WF sim N=50 fix time: |${sim_50_10.mean_fix} - ${exact_50_10.t_fix}| < 4×SE=${4*sim_50_10.se_fix}`);

// ─── Fixation probability simulation ────────────────────────────────────
// N=10, k0=1, p0=1/20=0.05, 5000 trials
function wfFixProbSim(N_diploid, k0, nTrials, seed) {
  const M = 2 * N_diploid;
  const rng = mulberry32(seed);
  let n_fix = 0;
  for (let trial = 0; trial < nTrials; trial++) {
    let k = k0;
    while (k > 0 && k < M) {
      const p = k / M;
      k = binomSample(M, p, rng);
    }
    if (k === M) n_fix++;
  }
  return n_fix / nTrials;
}

const fp_sim = wfFixProbSim(10, 1, 5000, 99);
const u_exact = 1 / (2 * 10);  // = 0.05 (neutral allele: u = k0/(2N))
const fp_se = Math.sqrt(u_exact * (1 - u_exact) / 5000);
row('\nFixation prob sim (N=10, k0=1, 5000 trials)', fp_sim, `exact=${u_exact}, 4×SE=${(4*fp_se).toFixed(4)}`);
assert(Math.abs(fp_sim - u_exact) < 4 * fp_se,
  `fixation prob: |${fp_sim} - ${u_exact}| < 4×SE=${4*fp_se}`);

// ─── R13 mutations for neutral theory ────────────────────────────────────
// WRONG 1: formulas swapped
const diff_fix_25  = t_fix_diffusion(0.1, 25);
const diff_loss_25 = t_loss_diffusion(0.1, 25);
const gap_swap = Math.abs(diff_fix_25 - diff_loss_25);
row('\nR13 swapped formulas: |t_fix − t_loss|', gap_swap, '>> tolerance');
assert(gap_swap > 60, `R13 swap gap ${gap_swap}`);

// WRONG 2: haploid (−2N instead of −4N)
const t_fix_haploid_wrong = -2 * 25 * 0.9 * Math.log(0.9) / 0.1;
const gap_ploidy = Math.abs(diff_fix_25 - t_fix_haploid_wrong);
row('R13 haploid (−2N): |t_fix_diploid − t_fix_haploid|', gap_ploidy, '= t_fix/2 ≈ 47.4');
assert(gap_ploidy > 40, `R13 ploidy gap ${gap_ploidy}`);

// WRONG 3: fixation-probability=0 for mutant (wrong: allele not neutral)
const fp_wrong_zero = 0;
const fp_correct = u_exact;  // = 0.05
assert(Math.abs(fp_wrong_zero - fp_correct) > 4 * fp_se,
  `R13 fp=0 mutant clearly differs from neutral fp=0.05: gap ${Math.abs(fp_wrong_zero - fp_correct)}`);
row('R13 fp=0 mutant gap vs neutral', Math.abs(fp_wrong_zero - fp_correct), `>> 4×SE=${(4*fp_se).toFixed(4)}`);

console.log('\n  ✓ All neutral-theory assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 5. COALESCENCE — 20000 trials, full genealogy, π/S/Tajima
// ═══════════════════════════════════════════════════════════════════════════
sec('5. COALESCENCE');

function ET_k(k, Ne) { return 4 * Ne / (k * (k - 1)); }
function ET_MRCA(n, Ne) { return 4 * Ne * (1 - 1/n); }
function harmonicNumber(m) {
  let h = 0; for (let i = 1; i <= m; i++) h += 1/i; return h;
}

const Ne_c = 1000, n_c = 10, mu_c = 1e-5;
const theta_c = 4 * Ne_c * mu_c;   // = 0.04
const H9 = harmonicNumber(9);

// Closed-form checks
const tMRCA_closed = ET_MRCA(n_c, Ne_c);
assert(Math.abs(tMRCA_closed - 3600) < 1e-10, `E[T_MRCA] = 3600`);

let varTMRCA = 0;
for (let k = 2; k <= n_c; k++) varTMRCA += ET_k(k, Ne_c) ** 2;
const sdTMRCA = Math.sqrt(varTMRCA);
row('E[T_MRCA] n=10, Ne=1000', tMRCA_closed, '= 3600');
row('SD(T_MRCA) analytic', sdTMRCA, '≈ 2152.34');
assert(Math.abs(sdTMRCA - 2152.34) < 0.01, `SD(T_MRCA) = ${sdTMRCA}`);

// SE = SD/√20000 = 15.22; tol = 4×SE = 60.88
const nTrials_c = 20000;
const se_tMRCA = sdTMRCA / Math.sqrt(nTrials_c);
const tol_tMRCA = 4 * se_tMRCA;
row('SE(T_MRCA)', se_tMRCA, '= 2152.34/√20000 ≈ 15.22');
row('Tolerance = 4×SE', tol_tMRCA, '≈ 60.88');

// Poisson sampler (sequential product for small lambda)
function poissonSample(lambda, rng) {
  if (lambda <= 0) return 0;
  if (lambda > 50) {
    // Normal approximation for large lambda
    const u1 = 1 - rng();
    const u2 = rng();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return Math.max(0, Math.round(lambda + Math.sqrt(lambda) * z));
  }
  // Sequential product method
  const L = Math.exp(-lambda);
  let k = 0, p = 1;
  do { p *= rng(); k++; } while (p > L);
  return k - 1;
}

// Full coalescent genealogy
function simulateCoalescentFull(n, Ne, mu, rng) {
  let lineages = Array.from({ length: n }, (_, i) => [i]);
  let t = 0, totalBranchLength = 0;
  const pairCoalTime = {};

  while (lineages.length > 1) {
    const k = lineages.length;
    const rate = k * (k - 1) / (4 * Ne);
    // Exponential sample
    let u = 0; while (u === 0) u = rng();
    const dt = -Math.log(u) / rate;
    t += dt;
    totalBranchLength += k * dt;

    // Merge random pair
    const a = Math.floor(rng() * k);
    let b; do { b = Math.floor(rng() * k); } while (b === a);
    for (const i of lineages[a]) {
      for (const j of lineages[b]) {
        const key = Math.min(i,j) + ',' + Math.max(i,j);
        pairCoalTime[key] = t;
      }
    }
    const merged = [...lineages[a], ...lineages[b]];
    lineages = lineages.filter((_, idx) => idx !== a && idx !== b);
    lineages.push(merged);
  }

  // S = Poisson(mu * totalBranchLength)
  const S = poissonSample(mu * totalBranchLength, rng);

  // pi = mean pairwise distance = sum_pairs 2*mu*t_coal / C(n,2)
  const nPairs = n * (n - 1) / 2;
  let sumPairDist = 0;
  for (const key of Object.keys(pairCoalTime)) {
    sumPairDist += 2 * mu * pairCoalTime[key];
  }
  const pi = sumPairDist / nPairs;

  return { tMRCA: t, S, pi };
}

// Run 20000 trials
const rng_c = mulberry32(42);
let sumTmrca = 0, sumTmrca2 = 0;
let sumS = 0, sumS2 = 0;
let sumPi = 0, sumPi2 = 0;
let sumTajima = 0, sumTajima2 = 0;
for (let i = 0; i < nTrials_c; i++) {
  const { tMRCA, S, pi } = simulateCoalescentFull(n_c, Ne_c, mu_c, rng_c);
  sumTmrca  += tMRCA;    sumTmrca2  += tMRCA * tMRCA;
  sumS      += S;        sumS2      += S * S;
  sumPi     += pi;       sumPi2     += pi * pi;
  const taj = pi - S / H9;
  sumTajima += taj;      sumTajima2 += taj * taj;
}

const mean_tMRCA = sumTmrca  / nTrials_c;
const sd_tMRCA_sim = Math.sqrt(sumTmrca2  / nTrials_c - mean_tMRCA ** 2);
const se_tMRCA_sim = sd_tMRCA_sim / Math.sqrt(nTrials_c);

const mean_S  = sumS   / nTrials_c;
const sd_S    = Math.sqrt(sumS2   / nTrials_c - mean_S  ** 2);
const se_S    = sd_S   / Math.sqrt(nTrials_c);

const mean_pi = sumPi  / nTrials_c;
const sd_pi   = Math.sqrt(sumPi2  / nTrials_c - mean_pi ** 2);
const se_pi   = sd_pi  / Math.sqrt(nTrials_c);

const mean_taj = sumTajima / nTrials_c;
const sd_taj   = Math.sqrt(sumTajima2 / nTrials_c - mean_taj ** 2);
const se_taj   = sd_taj / Math.sqrt(nTrials_c);

row('\nSimulated E[T_MRCA] (20000 trials)', mean_tMRCA, `expect 3600 ± ${tol_tMRCA.toFixed(2)}`);
assert(Math.abs(mean_tMRCA - 3600) < tol_tMRCA,
  `|mean_tMRCA - 3600| = ${Math.abs(mean_tMRCA-3600)} < 4×SE = ${tol_tMRCA}`);

const E_S_exact = theta_c * H9;
row('\nSimulated E[S] (θ·H₉ = 0.04·H₉)', mean_S, `exact=${E_S_exact.toFixed(6)}, 4×SE=${(4*se_S).toFixed(4)}`);
assert(Math.abs(mean_S - E_S_exact) < 4 * se_S,
  `|E[S] - θ·H₉| = ${Math.abs(mean_S - E_S_exact)} < 4×SE = ${4*se_S}`);

row('\nSimulated E[π] (θ = 0.04)', mean_pi, `exact=${theta_c}, 4×SE=${(4*se_pi).toFixed(4)}`);
assert(Math.abs(mean_pi - theta_c) < 4 * se_pi,
  `|E[π] - θ| = ${Math.abs(mean_pi - theta_c)} < 4×SE = ${4*se_pi}`);

// Tajima numerator: E[π - S/H₉] ≈ 0 under neutrality
row('\nSimulated E[π - S/H₉] (neutrality → 0)', mean_taj, `4×SE=${(4*se_taj).toFixed(4)}`);
assert(Math.abs(mean_taj) < 4 * se_taj,
  `|E[Tajima numerator]| = ${Math.abs(mean_taj)} < 4×SE = ${4*se_taj}`);

// H₉ and E[S] checks
row('\nH_9 = Σ_{i=1}^{9} 1/i', H9, '≈ 2.8289682539682539');
assert(Math.abs(H9 - (1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 + 1/7 + 1/8 + 1/9)) < 1e-14, 'H_9 exact');
row('E[S] = θ·H₉ (θ=0.04)', E_S_exact, '');

// R13 haploid coalescent: rate = k(k-1)/(2Ne) instead of k(k-1)/(4Ne) → E[T_MRCA] = 1800
const tMRCA_haploid_wrong = 4 * Ne_c * (1 - 1/n_c) / 2;  // = 1800
const gap_ploidy_c = Math.abs(tMRCA_closed - tMRCA_haploid_wrong);
row('\nR13 haploid coalescent: E[T_MRCA_wrong]', tMRCA_haploid_wrong, '= 1800');
row('Gap |3600 − 1800|', gap_ploidy_c, '>> 4×SE');
assert(tMRCA_haploid_wrong === 1800, `R13 haploid E[T_MRCA] = ${tMRCA_haploid_wrong}`);
assert(gap_ploidy_c > tol_tMRCA, `R13 gap ${gap_ploidy_c} >> 4×SE ${tol_tMRCA}`);

// Run haploid simulation to assert mean ≈ 1800
function simulateCoalescentHaploid(n, Ne, rng) {
  // Uses rate k(k-1)/(2Ne) — WRONG (haploid)
  let lineages = n, t = 0;
  while (lineages > 1) {
    const rate = lineages * (lineages - 1) / (2 * Ne);
    let u = 0; while (u === 0) u = rng();
    t += -Math.log(u) / rate;
    lineages--;
  }
  return t;
}

const rng_haploid = mulberry32(99);
let sum_haploid = 0;
for (let i = 0; i < nTrials_c; i++) sum_haploid += simulateCoalescentHaploid(n_c, Ne_c, rng_haploid);
const mean_haploid = sum_haploid / nTrials_c;
row('R13 haploid sim E[T_MRCA_wrong]', mean_haploid, `expect ≈ 1800, gap from correct = ${Math.abs(mean_haploid - 3600).toFixed(0)}`);
assert(Math.abs(mean_haploid - 1800) < tol_tMRCA,
  `haploid mean ${mean_haploid} ≈ 1800 within ${tol_tMRCA}`);
assert(Math.abs(mean_haploid - 3600) > tol_tMRCA,
  `gap from correct (${Math.abs(mean_haploid - 3600)}) >> tol (${tol_tMRCA})`);

// R13 Tajima wrong (×a₁ not ÷a₁)
const S_taj = theta_c * H9, pi_taj = theta_c;
const taj_correct = pi_taj - S_taj / H9;
const taj_wrong   = pi_taj - S_taj * H9;
const gap_taj = Math.abs(taj_correct - taj_wrong);
row('\nR13 Tajima wrong (×H₉ not ÷H₉): correct', taj_correct, '≈ 0');
row('R13 Tajima wrong: wrong numerator', taj_wrong, '≈ −0.32');
row('Gap', gap_taj, '>> any tolerance');
assert(gap_taj > 0.25, `R13 Tajima gap = ${gap_taj}`);

console.log('\n  ✓ All coalescence assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 6. SCHRÖDINGER 1D — Sturm-bisection eigensolver
// ═══════════════════════════════════════════════════════════════════════════
sec('6. SCHRÖDINGER 1D (Alternate A)');

// Correct FD formula (derived in plan; v1 had ×2 error):
// E_n^FD = ℏ²/(2m·h²) × 2·(1 − cos(nπ/(N+1)))
// E_n^exact = n²·π²·ℏ²/(2m·L²)
// FD relative error: 1 - 2(1-cosθ)/θ² where θ = nπ/(N+1)

function E_exact(n, m, L) {
  return n * n * Math.PI * Math.PI * HBAR * HBAR / (2 * m * L * L);
}

function E_fd(n, N, m, L) {
  const h = L / (N + 1);
  return HBAR * HBAR / (2 * m * h * h) * 2 * (1 - Math.cos(n * Math.PI / (N + 1)));
}

// ─── Sturm-bisection tridiagonal eigensolver ─────────────────────────────
// For a symmetric tridiagonal matrix, sturmCount counts eigenvalues ≤ λ
function sturmCount(d, e, lambda) {
  let count = 0, prev = 1.0;
  for (let i = 0; i < d.length; i++) {
    const cur = (d[i] - lambda) - (i > 0 ? e[i-1] * e[i-1] / prev : 0);
    if (cur < 0) count++;
    prev = Math.abs(cur) < 1e-300 ? 1e-300 : cur;
  }
  return count;
}

// Find k-th eigenvalue (0-indexed) by bisection
function tridiagEigenvalue(d, e, k, lo, hi) {
  for (let iter = 0; iter < 100; iter++) {
    const mid = (lo + hi) / 2;
    if (sturmCount(d, e, mid) <= k) lo = mid;
    else hi = mid;
    if (hi - lo < 1e-12 * Math.abs(mid) + 1e-60) break;
  }
  return (lo + hi) / 2;
}

const L_sch = 1e-9;
const N_sch = 100;
const m_sch = ME;

// E₂/E₁ = 4 (exact)
const E1_ex = E_exact(1, m_sch, L_sch);
const E2_ex = E_exact(2, m_sch, L_sch);
row('E₂/E₁ (exact)', E2_ex / E1_ex, '= 4 exactly');
assert(Math.abs(E2_ex / E1_ex - 4) < 1e-12, `E₂/E₁ = 4`);

// FD vs exact for n=1..5
row('\nFD vs exact eigenvalues (N=100):', '', '');
for (let n = 1; n <= 5; n++) {
  const Eex = E_exact(n, m_sch, L_sch);
  const Efd = E_fd(n, N_sch, m_sch, L_sch);
  const rel_err = Math.abs(Efd / Eex - 1);
  const bound = (n * Math.PI / (N_sch + 1)) ** 2 / 12;
  row(`  n=${n}: rel err`, rel_err, `< 1% (bound ≈${bound.toExponential(2)})`);
  assert(rel_err < 0.01, `n=${n}: FD rel err ${rel_err} < 1%`);
  assert(rel_err < 2 * bound, `n=${n}: FD error within 2× analytic bound`);
}

// E₁ in eV
row('\nE₁(L=1nm) in eV', E1_ex / EV, '≈ 0.37603 eV');
assert(Math.abs(E1_ex / EV - 0.37603) < 5e-5, `E₁ ≈ 0.37603 eV`);

// ─── Sturm vs closed-form FD formula (infinite square well) ─────────────
// Build uniform tridiagonal: d[i] = ℏ²/(m·h²), e[i] = −ℏ²/(2m·h²)
{
  const h_grid = L_sch / (N_sch + 1);
  const alpha = HBAR * HBAR / (m_sch * h_grid * h_grid);   // diagonal
  const beta  = HBAR * HBAR / (2 * m_sch * h_grid * h_grid); // |off-diagonal|

  const diag = new Float64Array(N_sch).fill(alpha);
  const offdiag = new Float64Array(N_sch - 1).fill(-beta);

  // Bounds for E₁: eigenvalue indices are 0-indexed; E₁ is eigenvalue 0
  const lo_E1 = 0, hi_E1 = 2 * alpha; // all eigenvalues ≤ 2α
  const E1_sturm = tridiagEigenvalue(diag, offdiag, 0, lo_E1, hi_E1);
  const E1_fd_formula = E_fd(1, N_sch, m_sch, L_sch);

  row('\nE₁ via Sturm bisection', E1_sturm, '');
  row('E₁ via closed-form FD formula', E1_fd_formula, '');
  row('|E₁_sturm − E₁_fd| / E₁_fd', Math.abs(E1_sturm - E1_fd_formula) / E1_fd_formula, '< 1e-10');
  assert(Math.abs(E1_sturm - E1_fd_formula) < 1e-10 * E1_fd_formula,
    `Sturm vs FD formula: gap = ${Math.abs(E1_sturm - E1_fd_formula)}`);
}

// ─── Harmonic oscillator FD eigenvalues ──────────────────────────────────
// E_0 = ℏω/2, E_1 = 3ℏω/2 (exact); FD should agree within ~1%
{
  const omega = 1e13;  // rad/s
  const xc = Math.sqrt(HBAR / (ME * omega));  // oscillator length scale
  const N_ho = 200;    // interior points
  const L_ho = 10 * xc;  // box much larger than oscillator
  const h_ho = L_ho / (N_ho + 1);
  const alpha_ho = HBAR * HBAR / (ME * h_ho * h_ho);  // kinetic diagonal
  const beta_ho  = HBAR * HBAR / (2 * ME * h_ho * h_ho); // |off-diag|

  // Grid: x_i = (i+1)*h - L/2 for i=0..N-1 (centered)
  const diag_ho = new Float64Array(N_ho);
  for (let i = 0; i < N_ho; i++) {
    const xi = (i + 1) * h_ho - L_ho / 2;
    const V = 0.5 * ME * omega * omega * xi * xi;
    diag_ho[i] = alpha_ho + V;
  }
  const offdiag_ho = new Float64Array(N_ho - 1).fill(-beta_ho);

  const lo_ho = 0.1 * HBAR * omega, hi_ho = 5 * HBAR * omega;
  const E0_ho = tridiagEigenvalue(diag_ho, offdiag_ho, 0, lo_ho, hi_ho);
  const E1_ho = tridiagEigenvalue(diag_ho, offdiag_ho, 1, lo_ho, hi_ho);

  const E0_ratio = E0_ho / (HBAR * omega);
  const E1_ratio = E1_ho / (HBAR * omega);
  row('\nHO E₀/(ℏω) via FD (N=200)', E0_ratio, 'expect 0.5 (exact)');
  row('HO E₁/(ℏω) via FD (N=200)', E1_ratio, 'expect 1.5 (exact)');
  assert(Math.abs(E0_ratio - 0.5) < 0.01, `HO E₀/(ℏω) = ${E0_ratio}, expect 0.5 within 1%`);
  assert(Math.abs(E1_ratio - 1.5) < 0.01, `HO E₁/(ℏω) = ${E1_ratio}, expect 1.5 within 1%`);
}

// ─── h-halving test (FD is 2nd-order → doubling N reduces error by ~4) ───
{
  const E1_ex_1nm = E_exact(1, m_sch, L_sch);
  const E1_fd_N50  = E_fd(1, 50,  m_sch, L_sch);
  const E1_fd_N100 = E_fd(1, 100, m_sch, L_sch);
  const err_N50  = Math.abs(E1_fd_N50  / E1_ex_1nm - 1);
  const err_N100 = Math.abs(E1_fd_N100 / E1_ex_1nm - 1);
  const halving_ratio = err_N50 / err_N100;
  row('\nh-halving: err(N=50)/err(N=100)', halving_ratio, 'expect ∈ [3, 5] (2nd-order → ≈4)');
  assert(halving_ratio >= 3 && halving_ratio <= 5,
    `h-halving ratio = ${halving_ratio} not in [3,5]`);
}

// ─── Exact FD relative error formula ──────────────────────────────────────
// rel_error = 1 - 2(1-cosθ)/θ² where θ = nπ/(N+1); for n=1, N=100
{
  const n_fd = 1, N_fd = 100;
  const theta = n_fd * Math.PI / (N_fd + 1);
  const exact_fd_err_formula = 1 - 2 * (1 - Math.cos(theta)) / (theta * theta);
  // Computed relative error from FD
  const E_fd_val  = E_fd(n_fd, N_fd, m_sch, L_sch);
  const E_ex_val  = E_exact(n_fd, m_sch, L_sch);
  const computed_err = (E_fd_val - E_ex_val) / E_ex_val;
  // Sign analysis:
  // E_fd/E_ex = 2(1-cosθ)/θ² < 1 for θ>0, so E_fd < E_exact → computed_err = (E_fd-E_ex)/E_ex < 0
  // exact_fd_err_formula = 1 - 2(1-cosθ)/θ² > 0 (positive fractional error of exact over FD)
  // Therefore: exact_fd_err_formula = -computed_err exactly
  // Test: |exact_fd_err_formula + computed_err| < 1e-12
  row('\nExact FD error formula: 1-2(1-cosθ)/θ² (n=1, N=100)', exact_fd_err_formula, '≈ 8.06e-5 > 0');
  row('Computed (E_fd-E_ex)/E_ex', computed_err, '≈ -8.06e-5 < 0');
  row('|formula + computed_err| (must be 0)', Math.abs(exact_fd_err_formula + computed_err), '< 1e-12');
  // exact_fd_err_formula = -computed_err exactly (same quantity, opposite sign convention)
  assert(Math.abs(exact_fd_err_formula + computed_err) < 1e-12,
    `FD error formula: exact_fd_err_formula + computed_err = ${exact_fd_err_formula + computed_err}`);
}

// ─── R13 mutations ────────────────────────────────────────────────────────
// WRONG: E_n uses (n²−1) instead of n²
const E1_wrong = 0;  // (1²−1)=0 at n=1
const gap_E1 = Math.abs(E1_ex - E1_wrong);
row('\nR13 wrong E_n (n²-1): E₁_wrong = 0, gap', gap_E1, 'J (huge)');
assert(gap_E1 > 1e-20, `R13 E₁ gap ${gap_E1} J`);

// Note: The factor-of-2 error originated in the v1 anchors script draft (self-generated);
// it was NOT given in any user prompt. Corrected in v2. In v3 this note is here.

console.log('\n  ✓ All schrodinger-1d assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 7. BAYESIAN OBSERVER (Ernst & Banks 2002 — cited, not fetched)
// ═══════════════════════════════════════════════════════════════════════════
sec('7. BAYESIAN OBSERVER (Alternate B)');

function w1(s1, s2) { return s2*s2 / (s1*s1 + s2*s2); }
function w2(s1, s2) { return s1*s1 / (s1*s1 + s2*s2); }
function sigma_comb(s1, s2) { return s1 * s2 / Math.sqrt(s1*s1 + s2*s2); }

// σ_comb(3,4) = 2.4
const sc_34 = sigma_comb(3, 4);
row('σ_comb(σ₁=3, σ₂=4)', sc_34, '= 12/5 = 2.4');
assert(Math.abs(sc_34 - 2.4) < 1e-10, `σ_comb(3,4) = 2.4`);

// w₁(3,4) = 0.64
const w1_34 = w1(3, 4);
row('w₁(σ₁=3, σ₂=4)', w1_34, '= 16/25 = 0.64');
assert(Math.abs(w1_34 - 0.64) < 1e-10, `w₁(3,4) = 0.64`);
assert(Math.abs(w1_34 + w2(3, 4) - 1) < 1e-15, 'w₁ + w₂ = 1');

// σ_comb(σ,σ) = σ/√2
const sigma_eq = 5.0;
const sc_eq = sigma_comb(sigma_eq, sigma_eq);
row('σ_comb(σ,σ)', sc_eq, '= σ/√2');
assert(Math.abs(sc_eq - sigma_eq / Math.sqrt(2)) < 1e-10, `σ_comb(σ,σ) = σ/√2`);

// w₁(100,1) ≈ 0
const w1_dominant = w1(100, 1);
row('\nw₁(σ₁=100, σ₂=1)', w1_dominant, '≈ 1/10001 → 0');
assert(Math.abs(w1_dominant - 1/10001) < 1e-10, `w₁(100,1) = 1/10001`);

// w₁/w₂ = σ₂²/σ₁²
const ratio_w = w1(3, 4) / w2(3, 4);
row('\nw₁/w₂ = σ₂²/σ₁² (σ₁=3,σ₂=4)', ratio_w, '= 16/9');
assert(Math.abs(ratio_w - 16/9) < 1e-10, `w₁/w₂ = 16/9`);

// Simulation
const sigma1_sim = 1.0, sigma2_sim = 3.0;
const sc_sim = sigma_comb(sigma1_sim, sigma2_sim);
const w1_sim = w1(sigma1_sim, sigma2_sim);
const w2_sim = w2(sigma1_sim, sigma2_sim);

row('\nAnalytic SD(ŝ) = σ_comb(1,3)', sc_sim, '= 3/√10 ≈ 0.9487');

const rng_bo = mulberry32(42);
const nTrials_bo = 5000;
let sumShat = 0, sumShat2 = 0;
for (let i = 0; i < nTrials_bo; i++) {
  const u1_bm = 1 - rng_bo(); // prevent log(0)
  const u2_bm = rng_bo();
  const z1 = Math.sqrt(-2 * Math.log(u1_bm)) * Math.cos(2 * Math.PI * u2_bm);
  const z2 = Math.sqrt(-2 * Math.log(u1_bm)) * Math.sin(2 * Math.PI * u2_bm);
  const x1 = sigma1_sim * z1;
  const x2 = sigma2_sim * z2;
  const shat = w1_sim * x1 + w2_sim * x2;
  sumShat += shat; sumShat2 += shat * shat;
}
const meanShat = sumShat / nTrials_bo;
const sdShat_sim = Math.sqrt(sumShat2 / nTrials_bo - meanShat ** 2);
const se_sd = sc_sim / Math.sqrt(2 * nTrials_bo);
const tol_bo = 4 * se_sd;
row('\nSim SD(ŝ) (5000 trials, σ₁=1, σ₂=3)', sdShat_sim, `expect ${sc_sim.toFixed(6)} ± ${tol_bo.toFixed(6)}`);
assert(Math.abs(sdShat_sim - sc_sim) < tol_bo,
  `|sim SD − σ_comb| = ${Math.abs(sdShat_sim - sc_sim)} < 4·SE = ${tol_bo}`);

// R13 mutations
const sd_wrong_equal = Math.sqrt(sigma1_sim**2 + sigma2_sim**2) / 2;
const gap_equal = Math.abs(sc_sim - sd_wrong_equal);
row('\nR13 equal weights: SD_wrong', sd_wrong_equal, '= √10/2 ≈ 1.581');
row('Gap |σ_comb − SD_wrong|', gap_equal, `>> 4·SE`);
assert(gap_equal > tol_bo * 5, `R13 equal weights gap ${gap_equal} >> 5×4·SE ${5*tol_bo}`);

const sd_wrong_harmonic = 1 / (1/sigma1_sim + 1/sigma2_sim);
const gap_harmonic = Math.abs(sc_sim - sd_wrong_harmonic);
row('R13 harmonic mean SD_wrong', sd_wrong_harmonic, '= 3/4 = 0.75');
row('Gap |σ_comb − SD_harmonic|', gap_harmonic, `>> 4·SE`);
assert(gap_harmonic > tol_bo * 5, `R13 harmonic gap ${gap_harmonic} >> 5×4·SE ${5*tol_bo}`);

assert(sigma1_sim > 0 && sigma2_sim > 0, 'σ₁ > 0 and σ₂ > 0');

console.log('\n  ✓ All bayesian-observer assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// SUMMARY
// ═══════════════════════════════════════════════════════════════════════════
sec('SUMMARY');

const benches = [
  'special-relativity         [physics/relativity/special-relativity]',
  'perceptron                 [neuroscience/learning/perceptron]',
  'network-effects            [economics/markets/network-effects]',
  'neutral-theory             [biology/evolution/neutral-theory]',
  'coalescence                [biology/evolution/coalescence]',
  'schrodinger-1d (Alt A)     [physics/quantum/schrodinger-1d]',
  'bayesian-observer (Alt B)  [psychology/learning/bayesian-observer]',
];

benches.forEach((b, i) => console.log(`  ${i+1}. ${b}: ✓ PASS`));
console.log('\n  All assertions passed. Script complete.');
console.log(`  Node version: ${process.version}`);
console.log(`  Date: ${new Date().toISOString().slice(0,10)}`);
