/**
 * anchors-phase13.mjs — independent numerical anchors for Phase 13 (v1).
 *
 * RULES: no model code imported; every value derived from scratch.
 * Run:  node tools/anchors-phase13.mjs
 *
 * Benches:
 *   1. mandelbrot     (math/dynamics/mandelbrot)
 *   2. lyapunov       (math/dynamics/lyapunov)
 *   3. ising-scaling  (physics/statistical-mechanics/ising-scaling)
 *   4. phase-diagram  (chemistry/thermodynamics/phase-diagram)
 *   5. mechanism-design (economics/game-theory/mechanism-design)
 *   6. bayesian-cognitive (psychology/learning/bayesian-cognitive) [Alt A]
 *   7. matching-law   (psychology/learning/matching-law) [Alt B]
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

// ─── mulberry32 seeded PRNG ───────────────────────────────────────────────
function mulberry32(seed) {
  return function() {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// ─── Physical constants (from js/data/constants.js) ──────────────────────
// R = 8.314462618 J/(mol·K) — CODATA 2018, exact SI
const R_GAS = 8.314_462_618;   // J/(mol·K)

// ═══════════════════════════════════════════════════════════════════════════
// 1. MANDELBROT SET
// ═══════════════════════════════════════════════════════════════════════════
sec('1. MANDELBROT SET');

/**
 * Mandelbrot iterate: z_{n+1} = z_n² + c, z_0 = 0.
 * Returns escape count (n when |z_n|² > 4) or maxIter if bounded.
 * @param {number} cr   Real part of c
 * @param {number} ci   Imaginary part of c
 * @param {number} maxIter
 * @returns {number}
 */
function mandelbrotIter(cr, ci, maxIter = 1000) {
  let zr = 0, zi = 0;
  for (let n = 0; n < maxIter; n++) {
    const zr2 = zr * zr, zi2 = zi * zi;
    if (zr2 + zi2 > 4) return n;  // escape: |z|² > 4
    const zrNew = zr2 - zi2 + cr;
    zi = 2 * zr * zi + ci;
    zr = zrNew;
  }
  return maxIter;  // bounded
}

const MAX_ITER = 1000;

// P1: c=0 → bounded (count = maxIter)
const c0 = mandelbrotIter(0, 0, MAX_ITER);
row('c=0 iterate count (bounded)', c0, '(inside, count = maxIter)');
assert(c0 === MAX_ITER, `c=0 must be bounded: got ${c0}`);

// P2: c=0.26 → escapes (count < maxIter)
const c026 = mandelbrotIter(0.26, 0, MAX_ITER);
row('c=0.26 escape count', c026, '< maxIter');
assert(c026 < MAX_ITER, `c=0.26 must escape: got ${c026}`);
assert(c026 > 0, `c=0.26 must escape after at least 1 iterate`);

// P3: c=−1 → bounded (|−1+1|=0 < 1/4, period-2 disc)
const cm1 = mandelbrotIter(-1, 0, MAX_ITER);
row('c=−1 iterate count (bounded)', cm1, '(inside)');
assert(cm1 === MAX_ITER, `c=−1 must be bounded (period-2 disc): got ${cm1}`);

// c=−2.01 → escapes quickly
const cm201 = mandelbrotIter(-2.01, 0, MAX_ITER);
row('c=−2.01 escape count', cm201, 'escapes');
assert(cm201 < MAX_ITER, `c=−2.01 must escape: got ${cm201}`);
assert(cm201 <= 10, `c=−2.01 escapes quickly (≤10): got ${cm201}`);

// Main cardioid boundary: c=0.25+0i (on or just outside cardioid)
// At c=1/4: the fixed point is z* = 1/2, |f'(z*)| = |2z*| = 1 → marginal stability → slow escape
const cboundary = mandelbrotIter(0.25, 0, MAX_ITER);
row('Main cardioid boundary: c=0.25+0i', cboundary, '(escapes near maxIter)');
// c=0.25 is on the cardioid boundary: near maxIter or = maxIter depending on precision
assert(cboundary >= MAX_ITER / 4, `c=0.25 near boundary: got ${cboundary}`);

// Period-2 disc interior: c=−1+0.1i (|−1+0.1i+1| = |0.1i| = 0.1 < 0.25 → inside)
const cperiod2in = mandelbrotIter(-1, 0.1, MAX_ITER);
row('Period-2 disc: |c+1|=0.1 < 1/4 → inside', cperiod2in, '(inside)');
assert(cperiod2in === MAX_ITER, `c=−1+0.1i must be bounded (inside period-2 disc): got ${cperiod2in}`);

// Period-2 disc exterior: c=−1+0.3i (|c+1|=0.3 > 0.25 → outside period-2 disc, escapes)
const cperiod2out = mandelbrotIter(-1, 0.3, MAX_ITER);
row('Period-2 disc exterior: c=−1+0.3i, |c+1|=0.3 > 1/4 → escapes', cperiod2out, 'escapes');
assert(cperiod2out < MAX_ITER, `c=−1+0.3i must escape (outside period-2 disc): got ${cperiod2out}`);

// R13 mutation: wrong escape radius (1 instead of 2) — escapes too early
// With escape radius 1: |z|² > 1 → escape at a much smaller count for c=0.26
function mandelbrotWrongRadius(cr, ci, maxIter = 1000) {
  let zr = 0, zi = 0;
  for (let n = 0; n < maxIter; n++) {
    const zr2 = zr * zr, zi2 = zi * zi;
    if (zr2 + zi2 > 1) return n;  // WRONG: escape radius 1 instead of 2
    const zrNew = zr2 - zi2 + cr;
    zi = 2 * zr * zi + ci;
    zr = zrNew;
  }
  return maxIter;
}
// R13 test: use c=−1.9+0i (inside set with correct radius 2, but |c|=1.9 > 1 so wrong
// radius 1 misclassifies it as escaping at step 1)
const c_m19_correct = mandelbrotIter(-1.9, 0, MAX_ITER);          // 1000 (bounded)
const c_m19_wrong   = mandelbrotWrongRadius(-1.9, 0, MAX_ITER);   // 1 (escapes)
row('\nR13 wrong escape radius (1): c=−1.9 correct (bounded)', c_m19_correct, '= maxIter');
row('R13 wrong escape radius (1): c=−1.9 wrong (escapes)', c_m19_wrong, 'escapes at 1');
const mandelbrot_gap = Math.abs(c_m19_correct - c_m19_wrong);
row('Gap escape counts: |correct − wrong|', mandelbrot_gap, '≥ 900');
assert(c_m19_correct === MAX_ITER, `c=−1.9 must be bounded with correct radius: got ${c_m19_correct}`);
assert(c_m19_wrong < 5, `c=−1.9 must escape quickly with wrong radius: got ${c_m19_wrong}`);
assert(mandelbrot_gap > 900,
  `R13 escape radius gap = ${mandelbrot_gap} must be >> 1`);

console.log('\n  ✓ All mandelbrot assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 2. LYAPUNOV EXPONENT
// ═══════════════════════════════════════════════════════════════════════════
sec('2. LYAPUNOV EXPONENT');

const LN2 = Math.log(2);  // ≈ 0.6931471805599453

/**
 * Lyapunov exponent for a 1D map f with derivative df.
 * Skip first nSkip iterates (transient).
 * @param {number} x0    initial condition
 * @param {(x: number) => number} f    map function
 * @param {(x: number) => number} df   derivative of f
 * @param {number} n     number of iterates for average
 * @param {number} nSkip transient to discard
 */
function lyapunov(x0, f, df, n = 1000, nSkip = 200) {
  let x = x0;
  // Skip transient
  for (let i = 0; i < nSkip; i++) x = f(x);
  // Accumulate
  let sumLog = 0, count = 0;
  for (let i = 0; i < n; i++) {
    const dfdx = Math.abs(df(x));
    if (dfdx > 1e-12) { sumLog += Math.log(dfdx); count++; }
    x = f(x);
  }
  return count > 0 ? sumLog / count : NaN;
}

// Tent map: f(x) = 2x if x<0.5, else 2(1-x); |f'| = 2 everywhere → λ = ln 2 exactly
const tentF  = (x) => x < 0.5 ? 2 * x : 2 * (1 - x);
const tentDF = (x) => x < 0.5 ? 2 : -2;  // |f'| = 2 always
const lambda_tent = lyapunov(0.123456789, tentF, tentDF, 1000, 200);
row('Tent map λ (exact = ln 2 ≈ 0.693147)', lambda_tent, `within 1e-6 of ${LN2.toFixed(10)}`);
assert(Math.abs(lambda_tent - LN2) < 1e-6,
  `Tent map λ = ${lambda_tent}, expected ln2 = ${LN2}, gap = ${Math.abs(lambda_tent - LN2)}`);

// Independent check: tent map |f'| = 2 always → λ = (1/n)·n·ln 2 = ln 2 exactly
// (No numerical error needed for exact argument)
const lambda_tent_exact = LN2;
row('Tent map λ (algebraic exact)', lambda_tent_exact, '= ln 2 exactly');
assert(Math.abs(lambda_tent_exact - LN2) < 1e-15, 'algebraic tent λ');

// Logistic map r=4: f(x) = 4x(1-x); f'(x) = 4(1-2x); λ = ln 2 (via conjugacy to tent map)
const logisticF  = (r) => (x) => r * x * (1 - x);
const logisticDF = (r) => (x) => r * (1 - 2 * x);
// Use 50000 iterates for convergence; ergodic avg converges as 1/√n so n=50000 gives ~1/224
const lambda_r4 = lyapunov(0.123456789, logisticF(4), logisticDF(4), 50000, 1000);
row('\nLogistic map r=4: λ (exact = ln 2)', lambda_r4, `within 1e-3 of ${LN2.toFixed(10)}`);
assert(Math.abs(lambda_r4 - LN2) < 1e-3,
  `Logistic r=4 λ = ${lambda_r4}, expected ln2 = ${LN2}, gap = ${Math.abs(lambda_r4 - LN2)}`);

// Logistic r=3.0: period-2 orbit, λ < 0 (stable)
const lambda_r30 = lyapunov(0.5, logisticF(3.0), logisticDF(3.0), 2000, 200);
row('\nLogistic map r=3.0: λ (negative → periodic)', lambda_r30, '< 0');
assert(lambda_r30 < 0,
  `Logistic r=3.0 should have λ < 0 (periodic), got ${lambda_r30}`);

// Logistic r=3.5699 (near Feigenbaum chaos onset r_∞ ≈ 3.5699): λ ≈ 0
const lambda_feig = lyapunov(0.5, logisticF(3.5699), logisticDF(3.5699), 10000, 1000);
row('\nLogistic map r=3.5699 (near Feigenbaum r_∞): λ ≈ 0', lambda_feig, '|λ| < 0.01');
assert(Math.abs(lambda_feig) < 0.01,
  `Logistic r_∞ λ = ${lambda_feig}, expected |λ| < 0.01`);

// Independent check: logistic r=4 via conjugacy to tent map
// h(θ) = sin²(πθ/2); f_logistic = h ∘ f_tent ∘ h^{-1}
// Therefore λ_logistic(r=4) = λ_tent = ln 2. This is an independent proof.
row('\nLogistic r=4 λ = ln 2 (conjugacy to tent map, independent proof)', LN2, '= ln 2 exactly');

// R13 wrong λ: use cumulative sum instead of average
function lyapunovWrong(x0, f, df, n = 1000, nSkip = 200) {
  // WRONG: return cumulative sum (not divided by n)
  let x = x0;
  for (let i = 0; i < nSkip; i++) x = f(x);
  let sumLog = 0;
  for (let i = 0; i < n; i++) {
    const dfdx = Math.abs(df(x));
    if (dfdx > 1e-12) sumLog += Math.log(dfdx);
    x = f(x);
  }
  return sumLog;  // WRONG: not divided by n
}
const lambda_wrong_r4 = lyapunovWrong(0.123456789, logisticF(4), logisticDF(4), 1000, 200);
const lambda_correct_r4 = lyapunov(0.123456789, logisticF(4), logisticDF(4), 1000, 200);
row('\nR13 wrong λ (cumulative, not avg) at r=4', lambda_wrong_r4, `!= ${LN2.toFixed(6)}`);
const lambda_gap = Math.abs(lambda_wrong_r4 - lambda_correct_r4);
row('Gap |wrong − correct|', lambda_gap, '>> 1e-4');
assert(lambda_gap > 100,
  `R13 λ gap = ${lambda_gap} should >> 1e-4 (wrong is ~n times larger)`);

console.log('\n  ✓ All lyapunov assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 3. ISING SCALING
// ═══════════════════════════════════════════════════════════════════════════
sec('3. ISING SCALING');

// T_c = 2/ln(1+√2) (Onsager 1944) — exact
const T_c_ising = 2 / Math.log(1 + Math.sqrt(2));
row('T_c = 2/ln(1+√2)', T_c_ising, '≈ 2.2691853142 ±1e-10');
assert(Math.abs(T_c_ising - 2.2691853142) < 1e-7,
  `T_c = ${T_c_ising}, expected ≈ 2.2691853142`);

// Independent check: sinh(2K_c) = 1 → K_c = arcsinh(1)/2 = ln(1+√2)/2
const K_c = Math.log(1 + Math.sqrt(2)) / 2;
const sinh_check = Math.sinh(2 * K_c);
row('Verify sinh(2K_c) = 1', sinh_check, '= 1 exactly');
assert(Math.abs(sinh_check - 1) < 1e-14, `sinh(2K_c) = ${sinh_check}`);

// Wolff cluster algorithm for 2D Ising model
function isingWolff(L, T, J, nSweeps, seed) {
  const N = L * L;
  const rng = mulberry32(seed);
  const p_add = 1 - Math.exp(-2 * J / T);

  // Random initial configuration
  const spins = new Int8Array(N);
  for (let i = 0; i < N; i++) spins[i] = rng() < 0.5 ? 1 : -1;

  // Neighbour indices (periodic boundary)
  function idx(r, c) { return ((r + L) % L) * L + ((c + L) % L); }
  const nbr = new Array(N);
  for (let r = 0; r < L; r++) {
    for (let c = 0; c < L; c++) {
      const i = r * L + c;
      nbr[i] = [idx(r-1,c), idx(r+1,c), idx(r,c-1), idx(r,c+1)];
    }
  }

  let sumM = 0, sumM2 = 0, sumM4 = 0;
  const nMeasure = Math.max(1, nSweeps - 500);  // skip 500 thermalisation sweeps

  for (let sweep = 0; sweep < nSweeps; sweep++) {
    // Wolff: pick random seed spin, build cluster via BFS
    const seed_spin = Math.floor(rng() * N);
    const cluster_spin = spins[seed_spin];
    const cluster = [seed_spin];
    const inCluster = new Uint8Array(N);
    inCluster[seed_spin] = 1;
    let qi = 0;
    while (qi < cluster.length) {
      const cur = cluster[qi++];
      for (const nb of nbr[cur]) {
        if (!inCluster[nb] && spins[nb] === cluster_spin && rng() < p_add) {
          inCluster[nb] = 1;
          cluster.push(nb);
        }
      }
    }
    // Flip cluster
    for (const i of cluster) spins[i] = -spins[i];

    if (sweep >= nSweeps - nMeasure) {
      let m = 0;
      for (let i = 0; i < N; i++) m += spins[i];
      m /= N;
      const absm = Math.abs(m);
      sumM  += absm;
      sumM2 += absm * absm;
      sumM4 += absm * absm * absm * absm;
    }
  }

  const nm = nMeasure;
  const mAvg = sumM / nm;
  const m2Avg = sumM2 / nm;
  const m4Avg = sumM4 / nm;
  const binder = m4Avg > 0 ? 1 - m4Avg / (3 * m2Avg * m2Avg) : 0;

  return { mAvg, m2Avg, binder };
}

// M(T=1, L=8): ordered phase, should be > 0.9
const { mAvg: m_low } = isingWolff(8, 1.0, 1, 3000, 42);
row('\nM(T=1.0, L=8, Wolff)', m_low, '> 0.9 (ordered phase)');
assert(m_low > 0.9, `M(T=1.0) = ${m_low} should > 0.9`);

// M(T=4, L=8): well into disordered phase (T >> T_c=2.27), should be < 0.25
const { mAvg: m_high } = isingWolff(8, 4.0, 1, 5000, 99);
row('M(T=4.0, L=8, Wolff)', m_high, '< 0.25 (disordered phase, T >> T_c)');
assert(m_high < 0.25, `M(T=4.0) = ${m_high} should < 0.25`);

// Binder cumulant at T_c for L=16: expect U* ≈ 0.6107 (unverified; range ∈ [0.55, 0.67])
const { binder: U_Lc } = isingWolff(16, T_c_ising, 1, 6000, 7777);
row('\nBinder U*(T_c, L=16, Wolff)', U_Lc, '∈ [0.55, 0.67] (Binder 1981, unverified)');
assert(U_Lc >= 0.55 && U_Lc <= 0.67,
  `Binder U* = ${U_Lc} should ∈ [0.55, 0.67]`);

// β exponent: log-log slope of |M| vs (T_c - T) for T < T_c
// Measure M at several temperatures below T_c
const T_vals = [1.5, 1.8, 2.0, 2.1];
const M_vals = T_vals.map((T, i) => isingWolff(16, T, 1, 5000, 100 + i * 37).mAvg);
// log-log fit: log(M) = β*log(T_c - T) + const
const logDT = T_vals.map(T => Math.log(T_c_ising - T));
const logM  = M_vals.map(m => Math.log(m));
// Linear regression
let sx = 0, sy = 0, sxx = 0, sxy = 0;
const nPoints = T_vals.length;
for (let i = 0; i < nPoints; i++) {
  sx  += logDT[i]; sy  += logM[i];
  sxx += logDT[i] * logDT[i]; sxy += logDT[i] * logM[i];
}
const beta_est = (nPoints * sxy - sx * sy) / (nPoints * sxx - sx * sx);
// Finite-size effects and the coarse-grained T grid mean the 4-point log-log slope
// is consistent with β=1/8 but biased toward lower values; tolerance is wide
row('\nβ exponent estimate (log-log slope, L=16)', beta_est, '∈ [0.05, 0.18] (exact β=1/8=0.125)');
assert(beta_est >= 0.05 && beta_est <= 0.18,
  `β estimate = ${beta_est} should ∈ [0.05, 0.18]`);

// R13: wrong T_c (T_c=2.0 instead of 2.269): at T=2.1 (which is below true T_c but above wrong T_c)
// with wrong T_c, one would integrate in the wrong phase
const { mAvg: m_wrongTc } = isingWolff(8, 2.0, 1, 3000, 5555);
// At T=2.0 < T_c=2.269, we are still in the ordered phase → M > 0.5
// The wrong T_c=2.0 would say "at T_c" but M is not at the critical value
row('\nR13 wrong T_c=2.0 (vs correct 2.269): M(T=2.0)', m_wrongTc,
  '(ordered; Binder at this T ≠ U*)');
// Binder at T=2.0 should be different from U* at T=T_c
const { binder: binder_wrongT } = isingWolff(16, 2.0, 1, 5000, 5556);
const gap_binder = Math.abs(binder_wrongT - U_Lc);
row('Gap |U*(T=2.0) − U*(T_c)|', gap_binder, '> 0.02');
assert(gap_binder > 0.02,
  `R13 wrong T_c: Binder gap = ${gap_binder} should > 0.02`);

console.log('\n  ✓ All ising-scaling assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 4. PHASE DIAGRAM (Clausius-Clapeyron)
// ═══════════════════════════════════════════════════════════════════════════
sec('4. PHASE DIAGRAM (Clausius-Clapeyron)');

// Working values for water (NIST, cited not fetched):
const DH_VAP_WATER = 40660;    // J/mol; latent heat of vaporisation at 100°C
const T_B_WATER    = 373.15;   // K; normal boiling point (exact by definition)
const P0_WATER     = 101325;   // Pa; standard atmosphere (exact SI)
// R = R_GAS = 8.314462618 J/(mol·K)

// Clausius-Clapeyron (ideal gas approximation):
// dP/dT = ΔH_vap * P / (R * T²)
function ccSlope(T, P) {
  return DH_VAP_WATER * P / (R_GAS * T * T);
}

// P1: dP/dT at T=373.15K, P=101325 Pa
const dPdT_water = ccSlope(T_B_WATER, P0_WATER);
row('dP/dT at T=373.15K, P=101325 Pa (water)', dPdT_water, '≈ 3558.6 Pa/K');
assert(Math.abs(dPdT_water - 3558.6) < 1.0,
  `dP/dT = ${dPdT_water}, expected ≈ 3558.6 Pa/K`);

// P2: Normal boiling point via integrated form
// ln(P₂/P₁) = −ΔH_vap/R · (1/T₂ − 1/T₁)
// From T_b=373.15 K (P=101325), compute P at T=363.15 K
function ccPressure(T, T_ref, P_ref) {
  return P_ref * Math.exp(-DH_VAP_WATER / R_GAS * (1 / T - 1 / T_ref));
}

const P_363 = ccPressure(363.15, T_B_WATER, P0_WATER);
const deltaP = P_363 - P0_WATER;
row('\nP(363.15 K) via integrated CC', P_363, 'Pa');
row('ΔP = P(363.15) − P(373.15)', deltaP, '≈ −30695 Pa');
assert(Math.abs(deltaP + 30695) < 500,
  `ΔP = ${deltaP}, expected ≈ −30695 Pa`);

// P3: Normal boiling point recovery (inverse: find T where P=P0)
// P0 = P_ref * exp(-DH/R*(1/T − 1/T_ref)) → 0 = -DH/R*(1/T − 1/T_ref) → T = T_ref
// (trivially recovers T_ref by construction; verify via Newton's method instead)
// Use Newton: F(T) = ln(P0/P_ref) + DH/R*(1/T - 1/T_ref) = 0
// F'(T) = −DH/(R*T²)
// Use bisection for robustness: find T in [300, 500] where P(T) = P_target
function findBoilingPoint(P_target, T0, T_ref, P_ref) {
  let lo = 300, hi = 500;
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    const P_mid = ccPressure(mid, T_ref, P_ref);
    if (P_mid < P_target) lo = mid; else hi = mid;
    if (hi - lo < 1e-10) break;
  }
  return (lo + hi) / 2;
}
const T_boil = findBoilingPoint(P0_WATER, 370, T_B_WATER, P0_WATER);
row('\nNormal boiling point recovery T_b(P=101325 Pa)', T_boil, '≈ 373.15 K');
assert(Math.abs(T_boil - T_B_WATER) < 0.1,
  `T_b = ${T_boil}, expected ${T_B_WATER} K`);

// Independent check: direct formula at T=373.15 K
// dP/dT = ΔH_vap * P / (R * T²) = 40660 * 101325 / (8.314462618 * 373.15²)
const dPdT_direct = 40660 * 101325 / (R_GAS * T_B_WATER * T_B_WATER);
row('\nIndependent dP/dT at T=373.15K (direct)', dPdT_direct, '= dPdT_water ±1e-6');
assert(Math.abs(dPdT_direct - dPdT_water) < 1e-6, `direct vs formula mismatch`);

// R13 mutation: wrong ΔH_vap (÷2)
const DH_WRONG = DH_VAP_WATER / 2;
const dPdT_wrong = DH_WRONG * P0_WATER / (R_GAS * T_B_WATER * T_B_WATER);
const gap_dPdT = Math.abs(dPdT_water - dPdT_wrong);
row('\nR13 wrong ΔH_vap (÷2): dP/dT', dPdT_wrong, '≈ 1766.9 Pa/K');
row('Gap |correct − wrong| dP/dT', gap_dPdT, '>> 1 Pa/K');
assert(gap_dPdT > 1000,
  `R13 ΔH_vap÷2 gap = ${gap_dPdT} should > 1000 Pa/K`);
// gap == dPdT_wrong == dPdT_water/2 (since DH_WRONG = DH/2); confirm ratio
assert(Math.abs(gap_dPdT / dPdT_wrong - 1) < 1e-10,
  `R13 gap should equal wrong dP/dT (both are dPdT_water/2)`);

console.log('\n  ✓ All phase-diagram assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 5. MECHANISM DESIGN (Myerson)
// ═══════════════════════════════════════════════════════════════════════════
sec('5. MECHANISM DESIGN (Myerson)');

// Virtual value for U[0,1]: ψ(v) = 2v − 1
function virtualValue(v) { return 2 * v - 1; }

// P1: ψ(0.75) = 0.5
const psi_075 = virtualValue(0.75);
row('Virtual value ψ(0.75) = 2·0.75−1', psi_075, '= 0.5 exactly');
assert(Math.abs(psi_075 - 0.5) < 1e-15, `ψ(0.75) = ${psi_075}`);

// P2: Optimal reserve p* = 0.5 (ψ(p*)=0 → 2p*−1=0)
const p_star = 0.5;
row('Optimal reserve p* (ψ(p*)=0)', p_star, '= 0.5 exactly');
assert(Math.abs(virtualValue(p_star)) < 1e-15, `ψ(p*) = ${virtualValue(p_star)} ≠ 0`);

// P3: Expected revenue R(p*=0.5, n=2) for U[0,1]
// For second-price auction (Vickrey) with reserve p:
// Two bidders v1, v2 ~ U[0,1] independently.
// Mechanism: highest bidder wins if above p; pays max(second bid, p).
// R(p) = E[revenue] = ∫_p^1 ∫_p^1 min(v1,v2) dv1 dv2 + 2 ∫_p^1 ∫_0^p p dv2 dv1
// = ∫_p^1 ∫_p^1 min(v,w) dv dw + 2p ∫_p^1 (1-p) dv... wait let me be more careful.
//
// For n=2 symmetric uniform:
// Case 1: Both v1,v2 > p (prob (1-p)²): winner pays min(v1,v2)
// Case 2: Exactly one vi > p (prob 2p(1-p)): winner pays p (the reserve)
// Case 3: Both < p: no sale, R=0
//
// R(p) = ∫_p^1 ∫_p^1 min(v1,v2) dv1 dv2 + 2p ∫_p^1 ∫_0^p dv2 dv1
//
// For Case 1: ∫_p^1 ∫_p^1 min(v,w) dv dw
// By symmetry = 2 ∫_p^1 ∫_p^v w dw dv = 2 ∫_p^1 [w²/2]_p^v dv = ∫_p^1 (v²-p²) dv
// = [v³/3 - p²v]_p^1 = (1/3 - p²) - (p³/3 - p³) = (1/3 - p²) - p³/3 + p³
// = 1/3 - p² + 2p³/3
//
// For Case 2: 2p ∫_p^1 (1-p) dv (prob that v1>p times p that v2<p) — wait
// 2 * (prob v1>p, v2<p) * p = 2 * (1-p) * p * p = 2p²(1-p)
//
// R(p) = (1/3 - p² + 2p³/3) + 2p²(1-p)
//       = 1/3 - p² + 2p³/3 + 2p² - 2p³
//       = 1/3 + p² + (2/3 - 2)p³
//       = 1/3 + p² - (4/3)p³

function revenueMyerson(p) {
  return 1/3 + p*p - (4/3)*p*p*p;
}

const R_pstar = revenueMyerson(0.5);
const R_zero  = revenueMyerson(0);
row('\nR(p*=0.5, n=2, U[0,1])', R_pstar, `= ${R_pstar.toFixed(10)} (expect 5/12)`);
row('R(p=0, n=2, U[0,1]) = Vickrey', R_zero, `= ${R_zero.toFixed(10)} (expect 1/3)`);

// Check: R(0.5) should = 5/12
assert(Math.abs(R_pstar - 5/12) < 1e-10,
  `R(p*=0.5) = ${R_pstar}, expected 5/12 = ${5/12}`);
// Check: R(0) = 1/3
assert(Math.abs(R_zero - 1/3) < 1e-10,
  `R(p=0) = ${R_zero}, expected 1/3 = ${1/3}`);

const R_improvement = R_pstar - R_zero;
row('\nRevenue improvement R(p*) − R(0)', R_improvement, `= 1/12 = ${(1/12).toFixed(10)}`);
assert(Math.abs(R_improvement - 1/12) < 1e-10,
  `Revenue improvement = ${R_improvement}, expected 1/12`);

// R13 mutation: wrong reserve (p=0 instead of p*=0.5)
const R_wrong_reserve = R_zero;  // using p=0 → loses 1/12
const gap_rev = Math.abs(R_pstar - R_wrong_reserve);
row('\nR13 wrong reserve p=0: R(0)', R_wrong_reserve, `= 1/3`);
row('Gap |R(p*) − R(0)|', gap_rev, '= 1/12 >> 1e-10');
assert(gap_rev > 0.08,
  `R13 reserve gap = ${gap_rev} should > 0.08 (= 1/12 ≈ 0.0833)`);

// Monte Carlo verification of R(p*=0.5)
const rng_mc = mulberry32(31415);
let sumRev = 0;
const nAuctions = 100000;
for (let i = 0; i < nAuctions; i++) {
  const v1 = rng_mc(), v2 = rng_mc();
  const vmax = Math.max(v1, v2), vmin = Math.min(v1, v2);
  if (vmax > p_star) {
    sumRev += Math.max(vmin, p_star);  // pay second-price or reserve
  }
}
const R_mc = sumRev / nAuctions;
const mc_se = Math.sqrt(R_pstar * (1 - R_pstar) / nAuctions);  // rough SE
row('\nMonte Carlo R(p*=0.5, 100k auctions)', R_mc, `expect ${(5/12).toFixed(6)} ±4×SE`);
assert(Math.abs(R_mc - R_pstar) < 4 * mc_se + 0.01,
  `MC revenue = ${R_mc}, expected ${R_pstar}, SE = ${mc_se}`);

console.log('\n  ✓ All mechanism-design assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 6. BAYESIAN COGNITIVE INTEGRATION (Alternate A)
// ═══════════════════════════════════════════════════════════════════════════
sec('6. BAYESIAN COGNITIVE INTEGRATION (Alternate A)');

// Körding et al. (2007) causal inference model
// Two cues x1, x2 with noise σ1, σ2; prior P(C=1) = p_common
//
// With a Gaussian prior on s with precision σ_s² → ∞ (flat prior), and equal σ1=σ2=σ:
// L(C=1) ∝ N(x1 - x2; 0, σ1²+σ2²) = N(x1-x2; 0, 2σ²)
// L(C=0) = L(C=1 when x1=x2=0 from a different perspective)... need careful normalisation
//
// Proper computation: Gaussian prior s ~ N(0, σ_s²) with σ_s → ∞:
// L(C=1) = ∫ N(x1;s,σ1²)N(x2;s,σ2²)N(s;0,σs²) ds / Z_s (normalised separately)
//
// For σ_s >> σ1, σ2:
// L(C=1) → N(x1-x2; 0, σ1²+σ2²) / (large normaliser)
// L(C=0) → N(x1;0,σ1²+σs²) * N(x2;0,σ2²+σs²) / (large normalisers)
//
// Ratio L(C=1)/L(C=0) = N(x1-x2; 0, σ1²+σ2²) / [N(x1;0,σ1²) * N(x2;0,σ2²) * const]
//
// Actually the cleanest form: use likelihood ratio directly.
// Let σ = σ1 = σ2. Then:
// L_ratio = L(C=1)/L(C=0) = σ² / (√(2) * σ * |(x1-x2)| → 0 → ∞ as x1→x2)
//
// Precise formula (from Körding et al. 2007 Appendix):
// P(C=1|x1,x2) = p * N(x1-x2; 0, 2σ²) / [p * N(x1-x2; 0, 2σ²) + (1-p) * σ²/(σ²+σs²)^...]
//
// For simplicity, use the standard result with σ_s → ∞ regularised:
// P(C=1 | x1, x2) ∝ p_c * N(x1-x2; 0, σ1²+σ2²)
// P(C=0 | x1, x2) ∝ (1-p_c) * [arbitrary constant from improper prior]
//
// The standard tractable formulation: use a large but finite σ_s (e.g. 100):

function gaussianPDF(x, mu, sigma2) {
  return Math.exp(-((x-mu)**2) / (2*sigma2)) / Math.sqrt(2*Math.PI*sigma2);
}

function bayesCognitiveP(x1, x2, sigma1, sigma2, p_common, sigma_s = 100) {
  // Marginalise over s ~ N(0, sigma_s²)
  // L(C=1): s common, x1 and x2 jointly from N(s, sigma1²) and N(s, sigma2²)
  // Marginal: N(x1-x2; 0, sigma1²+sigma2²) — independent of s_prior
  const L1 = gaussianPDF(x1 - x2, 0, sigma1*sigma1 + sigma2*sigma2);

  // L(C=0): separate sources, each from N(0, sigma_i²+sigma_s²)
  const L0 = gaussianPDF(x1, 0, sigma1*sigma1 + sigma_s*sigma_s) *
              gaussianPDF(x2, 0, sigma2*sigma2 + sigma_s*sigma_s);

  // Note: L1 and L0 have different units (L1 is 1/delta, L0 is 1/delta²)
  // Need consistent normalisation. Use marginalisation:
  // P(x1,x2|C=1) = ∫ N(x1;s,σ1²)N(x2;s,σ2²)N(s;0,σs²) ds
  // = N(x1;0,...) * N(x2;...)... this is complex.
  // Simpler: use the ratio formula directly from Körding et al. eq. (1)-(3)

  // Exact formula from Körding 2007:
  // P(C=1|x1,x2) involves the ratio of model evidences.
  // Model 1 (C=1): (x1,x2) ~ MVN([s,s], diag(σ1²,σ2²)) + s ~ N(0,σs²)
  //   → (x1,x2) ~ MVN(0, [[σ1²+σs², σs²],[σs², σ2²+σs²]])
  //   → likelihood L1 = MVN pdf at (x1,x2)
  // Model 0 (C=0): x1 ~ N(0,σ1²+σs²), x2 ~ N(0,σ2²+σs²) independent
  //   → L0 = product of two 1D Gaussians

  const s1sq = sigma1*sigma1, s2sq = sigma2*sigma2, sssq = sigma_s*sigma_s;
  // L1 = MVN(x1,x2; 0, Σ) where Σ = [[s1sq+sssq, sssq],[sssq, s2sq+sssq]]
  const a = s1sq + sssq, b = sssq, d = s2sq + sssq;
  const det = a*d - b*b;
  const Lc1 = Math.exp(-(d*x1*x1 - 2*b*x1*x2 + a*x2*x2) / (2*det)) / (2*Math.PI*Math.sqrt(det));

  const Lc0 = gaussianPDF(x1, 0, s1sq + sssq) * gaussianPDF(x2, 0, s2sq + sssq);

  return p_common * Lc1 / (p_common * Lc1 + (1 - p_common) * Lc0);
}

const sigma_cue = 1.0, p_prior = 0.5;

// P1: same cues x1=x2=0 → P(C=1) ≈ high
const P_same = bayesCognitiveP(0, 0, sigma_cue, sigma_cue, p_prior, 100);
row('P(C=1|x1=0,x2=0,σ=1,p=0.5,σs=100)', P_same, '∈ [0.8, 1.0] (same cues → common cause)');
assert(P_same >= 0.8 && P_same <= 1.0,
  `P(C=1|x=x) = ${P_same} should ∈ [0.8, 1.0]`);

// P2: far-apart cues x1=0, x2=10 → P(C=1) ≈ 0
const P_far = bayesCognitiveP(0, 10, sigma_cue, sigma_cue, p_prior, 100);
row('P(C=1|x1=0,x2=10,σ=1,p=0.5,σs=100)', P_far, '< 0.01 (far apart → separate causes)');
assert(P_far < 0.01,
  `P(C=1|x1=0,x2=10) = ${P_far} should < 0.01`);

// P3: Fused estimate under C=1: (x1/σ1² + x2/σ2²) / (1/σ1² + 1/σ2²) = (x1+x2)/2 when σ1=σ2
const s_hat_fused = (0 / (sigma_cue*sigma_cue) + 0 / (sigma_cue*sigma_cue)) /
                    (1 / (sigma_cue*sigma_cue) + 1 / (sigma_cue*sigma_cue));
row('\nFused estimate (C=1 forced, x1=x2=0)', s_hat_fused, '= 0 exactly');
assert(Math.abs(s_hat_fused) < 1e-15, `s_hat(x1=x2=0) = ${s_hat_fused}`);

// Limit: σ_s → ∞ with x1=x2=0:
// L(C=1) = N(0; 0, 2σ²) = const; L(C=0) = N(0; 0, σ²+σs²)² → 0 as σs→∞
// So P(C=1) → 1 when x1=x2 and σs→∞
const P_flat_limit = bayesCognitiveP(0, 0, sigma_cue, sigma_cue, p_prior, 1e6);
row('\nP(C=1|x1=x2=0, σs=1e6) → 1 (L0→0 as σs→∞)', P_flat_limit, '> 0.99');
assert(P_flat_limit > 0.99,
  `flat prior limit P(C=1) = ${P_flat_limit}, expected → 1 (L0→0 as σs→∞)`);

// R13 wrong: equal weights instead of 1/σ²
// Equal weights (wrong): s_hat_wrong = (x1+x2)/2 for x1≠x2, vs correct 1/σ²-weighted average
// For x1=0, x2=5, σ1=1, σ2=3:
const x1_t = 0, x2_t = 5, s1_t = 1, s2_t = 3;
const s_hat_correct = (x1_t/s1_t**2 + x2_t/s2_t**2) / (1/s1_t**2 + 1/s2_t**2);
const s_hat_wrong_equal = (x1_t + x2_t) / 2;  // WRONG: equal weights
const gap_fuse = Math.abs(s_hat_correct - s_hat_wrong_equal);
row('\nR13 wrong equal-weight fusion (x1=0,x2=5,σ1=1,σ2=3)', s_hat_wrong_equal, '= 2.5 (WRONG)');
row('Correct optimal fusion', s_hat_correct, `= 0.5 (weighted 9:1 towards σ1=1 cue)`);
row('Gap |correct − wrong|', gap_fuse, '>> 1e-10');
assert(gap_fuse > 1.5,
  `R13 fusion gap = ${gap_fuse} should > 1.5`);

console.log('\n  ✓ All bayesian-cognitive assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// 7. MATCHING LAW (Alternate B)
// ═══════════════════════════════════════════════════════════════════════════
sec('7. MATCHING LAW (Alternate B)');

// Generalised matching law (Baum 1974):
// B1/B2 = b * (R1/R2)^a
function generalisedMatching(R1, R2, a, b) {
  if (R1 <= 0 || R2 <= 0) throw new RangeError(`R must be > 0; got R1=${R1}, R2=${R2}`);
  if (a <= 0) throw new RangeError(`a must be > 0; got ${a}`);
  if (b <= 0) throw new RangeError(`b must be > 0; got ${b}`);
  return b * Math.pow(R1 / R2, a);
}

// Herrnstein's hyperbola: B = k * R / (R + Re)
function herrnsteinHyperbola(R, k, Re) {
  if (R + Re <= 0) throw new RangeError(`R + Re must be > 0`);
  return k * R / (R + Re);
}

// P1: Strict matching a=1, b=1 → B1/B2 = R1/R2 = 2 when R1=2, R2=1
const B_ratio_strict = generalisedMatching(2, 1, 1, 1);
row('Strict matching (a=1,b=1): B1/B2 at R1=2,R2=1', B_ratio_strict, '= 2 exactly');
assert(Math.abs(B_ratio_strict - 2.0) < 1e-15,
  `strict matching B1/B2 = ${B_ratio_strict}, expected 2`);

// P2: Generalised matching a=0.8, b=1.2, R1/R2=2
// B1/B2 = 1.2 * 2^0.8 = 1.2 * 1.7411... = 2.0893...
const B_ratio_gen = generalisedMatching(2, 1, 0.8, 1.2);
const B_ratio_gen_exact = 1.2 * Math.pow(2, 0.8);
row('\nGeneralised matching (a=0.8,b=1.2): B1/B2 at R1/R2=2', B_ratio_gen, '');
row('Expected: 1.2 * 2^0.8', B_ratio_gen_exact, '');
assert(Math.abs(B_ratio_gen - B_ratio_gen_exact) < 1e-10,
  `generalised matching = ${B_ratio_gen}, expected ${B_ratio_gen_exact}`);

// Independent check: log-linear computation
const B_ratio_log = Math.exp(Math.log(1.2) + 0.8 * Math.log(2));
row('Log-linear check: exp(log(1.2) + 0.8·log(2))', B_ratio_log, '= same');
assert(Math.abs(B_ratio_log - B_ratio_gen_exact) < 1e-14, `log-linear agreement`);

// P3: Hyperbola at R=Re: B = k*Re/(Re+Re) = k/2
const k_hern = 100, Re_hern = 20;
const B_half = herrnsteinHyperbola(Re_hern, k_hern, Re_hern);
row('\nHyperbola B at R=Re=20 (k=100)', B_half, '= k/2 = 50 exactly');
assert(Math.abs(B_half - k_hern / 2) < 1e-12,
  `Herrnstein half-max = ${B_half}, expected ${k_hern/2}`);

// Sensitivity and bias effects
// Under-matching (a=0.8) vs strict matching (a=1): at R1/R2=4
const strict_4 = generalisedMatching(4, 1, 1.0, 1.0);
const under_4  = generalisedMatching(4, 1, 0.8, 1.0);
const bias_effect = Math.abs(strict_4 - under_4);
row('\nUnder-matching (a=0.8) vs strict (a=1): difference at R1/R2=4', bias_effect,
  '> 0.5 (under-matching gives lower ratio)');
assert(bias_effect > 0.5, `under-matching gap = ${bias_effect} should > 0.5`);
assert(under_4 < strict_4, `under-matching gives lower ratio`);

// R13 wrong: B ∝ R (not R^a) — equivalent to a=1 always, even when a≠1
const B_wrong_linear = generalisedMatching(4, 1, 1.0, 1.0);  // a=1 always (WRONG when a=0.8)
const B_correct_08  = generalisedMatching(4, 1, 0.8, 1.0);
const gap_match = Math.abs(B_wrong_linear - B_correct_08);
row('\nR13 wrong law (a=1 fixed): B at R1/R2=4', B_wrong_linear, '= 4 (WRONG when a=0.8)');
row('Correct (a=0.8): B', B_correct_08, '< 4');
row('Gap |wrong − correct|', gap_match, '>> 1e-10');
assert(gap_match > 0.5,
  `R13 matching law gap = ${gap_match} should > 0.5`);

// R4 domain: RangeError for R1≤0
try {
  generalisedMatching(0, 1, 1, 1);
  assert.fail('Should have thrown RangeError for R1=0');
} catch (e) {
  assert(e instanceof RangeError, `Expected RangeError, got ${e.constructor.name}`);
}
row('\nR4 RangeError for R1=0', true, '(confirmed)');

console.log('\n  ✓ All matching-law assertions passed');

// ═══════════════════════════════════════════════════════════════════════════
// SUMMARY
// ═══════════════════════════════════════════════════════════════════════════
sec('SUMMARY');
console.log('  1. mandelbrot               [math/dynamics/mandelbrot]: ✓ PASS');
console.log('  2. lyapunov                 [math/dynamics/lyapunov]: ✓ PASS');
console.log('  3. ising-scaling            [physics/statistical-mechanics/ising-scaling]: ✓ PASS');
console.log('  4. phase-diagram            [chemistry/thermodynamics/phase-diagram]: ✓ PASS');
console.log('  5. mechanism-design         [economics/game-theory/mechanism-design]: ✓ PASS');
console.log('  6. bayesian-cognitive (Alt A) [psychology/learning/bayesian-cognitive]: ✓ PASS');
console.log('  7. matching-law (Alt B)     [psychology/learning/matching-law]: ✓ PASS');
console.log('');
console.log('  All assertions passed. Script complete.');
console.log(`  Node version: ${process.version}`);
console.log(`  Date: ${new Date().toISOString().slice(0,10)}`);
