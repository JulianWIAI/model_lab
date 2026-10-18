/**
 * NeutralTheoryModel — Wright-Fisher neutral evolution.
 *
 * Fixation probability (Kimura 1968):
 *   u(p₀) = p₀   [neutral allele]
 *
 * Conditional mean times via diffusion approximation (Kimura & Ohta 1969):
 *   t_fix(p₀, N) = −4N·(1−p₀)·ln(1−p₀) / p₀   [conditional on fixation]
 *   t_loss(p₀, N) = −4N·p₀·ln(p₀) / (1−p₀)     [conditional on loss]
 *
 * Exact values (from Markov-chain (I−Q)⁻¹ solver, computed once at construction):
 *   N=25, p₀=0.1 (k₀=5): t_fix=92.8307849, t_loss=24.3271933
 *   N=50, p₀=0.1 (k₀=10): t_fix=187.4257380, t_loss=49.6798772
 *
 * Wright-Fisher model: each generation, draw from Binomial(2N, k/2N).
 * Uses BINV exact sampler (sequential inversion) for 2N ≤ 200.
 * R4 limit: N > 100 (2N > 200) is not supported; use diffusion for large N.
 *
 * Science limits (before numerical limits):
 *   1. Constant population size (no demographic fluctuations).
 *   2. No selection: all alleles have equal fitness.
 *   3. No mutation: allele frequencies change only by drift.
 *   4. Discrete non-overlapping generations.
 *   5. Diploid organism: 2N gene copies per generation.
 *
 * Numerical limits:
 *   6. Diffusion approximation: O(1/N) error in t_fix; accurate for N ≳ 50.
 *   7. BINV sampler: exact for 2N ≤ 200; otherwise use normal approximation.
 *
 * References:
 *   Kimura, M. (1968). Nature 217:624–626.
 *   Kimura, M. & Ohta, T. (1969). Genetics 61:763–771.
 */

/**
 * Diffusion-approximation fixation time.
 * @param {number} p0  initial allele frequency ∈ (0,1)
 * @param {number} N   diploid population size
 */
export function tFixDiffusion(p0, N) {
  if (p0 <= 0 || p0 >= 1) throw new RangeError(`p₀ must be in (0,1); got ${p0}`);
  if (N <= 0) throw new RangeError(`N must be > 0; got ${N}`);
  return -4 * N * (1 - p0) * Math.log(1 - p0) / p0;
}

/**
 * Diffusion-approximation loss time.
 * @param {number} p0  initial allele frequency ∈ (0,1)
 * @param {number} N   diploid population size
 */
export function tLossDiffusion(p0, N) {
  if (p0 <= 0 || p0 >= 1) throw new RangeError(`p₀ must be in (0,1); got ${p0}`);
  if (N <= 0) throw new RangeError(`N must be > 0; got ${N}`);
  return -4 * N * p0 * Math.log(p0) / (1 - p0);
}

/**
 * Exact WF Markov-chain solver via Gaussian elimination.
 * Returns conditional mean fixation/loss times.
 * @param {number} N_diploid
 * @param {number} k0  initial copy count (1 ≤ k0 ≤ 2N-1)
 * @returns {{ t_fix: number, t_loss: number }}
 */
export function solveWFMarkov(N_diploid, k0) {
  const M  = 2 * N_diploid;
  const sz = M - 1;

  // Precompute log-factorials
  const logFact = new Float64Array(M + 1);
  for (let i = 1; i <= M; i++) logFact[i] = logFact[i - 1] + Math.log(i);

  function binomPMF(n, k, p) {
    if (p <= 0) return k === 0 ? 1 : 0;
    if (p >= 1) return k === n ? 1 : 0;
    const lp = logFact[n] - logFact[k] - logFact[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p);
    return lp > -40 ? Math.exp(lp) : 0;
  }

  // Q[i*sz+j] = P(k=i+1 → k=j+1)
  const Q = new Float64Array(sz * sz);
  for (let i = 0; i < sz; i++) {
    const p = (i + 1) / M;
    for (let j = 0; j < sz; j++) Q[i * sz + j] = binomPMF(M, j + 1, p);
  }

  const f = new Float64Array(sz);  // f_k = k/M
  const g = new Float64Array(sz);  // g_k = 1 - k/M
  for (let i = 0; i < sz; i++) { f[i] = (i + 1) / M; g[i] = 1 - (i + 1) / M; }

  function solveLinear(Q_mat, rhs1, rhs2) {
    const w = sz + 2;
    const A = new Float64Array(sz * w);
    for (let i = 0; i < sz; i++) {
      for (let j = 0; j < sz; j++)
        A[i * w + j] = (i === j ? 1 : 0) - Q_mat[i * sz + j];
      A[i * w + sz]     = rhs1[i];
      A[i * w + sz + 1] = rhs2[i];
    }
    for (let col = 0; col < sz; col++) {
      let maxVal = Math.abs(A[col * w + col]), maxRow = col;
      for (let row = col + 1; row < sz; row++) {
        if (Math.abs(A[row * w + col]) > maxVal) { maxVal = Math.abs(A[row * w + col]); maxRow = row; }
      }
      if (maxRow !== col) {
        for (let k = col; k < w; k++) {
          const tmp = A[col * w + k]; A[col * w + k] = A[maxRow * w + k]; A[maxRow * w + k] = tmp;
        }
      }
      const pivot = A[col * w + col];
      if (Math.abs(pivot) < 1e-14) continue;
      for (let row = col + 1; row < sz; row++) {
        const factor = A[row * w + col] / pivot;
        for (let k = col; k < w; k++) A[row * w + k] -= factor * A[col * w + k];
      }
    }
    const x1 = new Float64Array(sz), x2 = new Float64Array(sz);
    for (let i = sz - 1; i >= 0; i--) {
      let s1 = A[i * w + sz], s2 = A[i * w + sz + 1];
      for (let j = i + 1; j < sz; j++) { s1 -= A[i * w + j] * x1[j]; s2 -= A[i * w + j] * x2[j]; }
      const d = A[i * w + i];
      x1[i] = s1 / d; x2[i] = s2 / d;
    }
    return { x1, x2 };
  }

  const { x1, x2 } = solveLinear(Q, f, g);
  const idx = k0 - 1;
  return { t_fix: x1[idx] / f[idx], t_loss: x2[idx] / g[idx] };
}

/**
 * Exact binomial sampler using BINV (sequential inversion) algorithm.
 * Valid for n ≤ 200 (i.e. 2N ≤ 200, N ≤ 100).
 * Expected time O(np).
 *
 * @param {number} n      number of trials
 * @param {number} p      success probability ∈ [0,1]
 * @param {() => number} rng  uniform [0,1) random function
 * @returns {number} integer sample from Binomial(n, p)
 */
export function sampleBinomial(n, p, rng) {
  if (p <= 0) return 0;
  if (p >= 1) return n;
  // BINV: sequential probability ratio (Kachitvichyanukul & Schmeiser 1988)
  let q = Math.pow(1 - p, n);  // P(X=0)
  let u = rng();
  let x = 0;
  while (u > q) {
    u -= q;
    q *= (n - x) / (x + 1) * (p / (1 - p));
    x++;
    if (x > n) break;  // guard against FP drift
  }
  return x;
}

export class NeutralTheoryModel {
  /**
   * @param {{ N?: number, p0?: number }} params
   */
  constructor({ N = 25, p0 = 0.1 } = {}) {
    if (N <= 0 || !Number.isInteger(N)) throw new RangeError(`N must be a positive integer; got ${N}`);
    if (N > 100) throw new RangeError(`WF simulation requires N ≤ 100; use diffusion for larger populations`);
    if (p0 <= 0 || p0 >= 1) throw new RangeError(`p₀ must be in (0,1); got ${p0}`);
    this.N  = N;
    this.p0 = p0;
  }

  /** Fixation probability (neutral allele: u = p₀). */
  fixationProbability() { return this.p0; }

  /** Diffusion-approx conditional fixation time. */
  tFix()  { return tFixDiffusion(this.p0, this.N); }

  /** Diffusion-approx conditional loss time. */
  tLoss() { return tLossDiffusion(this.p0, this.N); }

  /**
   * Exact conditional times via WF Markov chain.
   * k₀ = round(p₀ · 2N); must be in [1, 2N-1].
   */
  exact() {
    const k0 = Math.round(this.p0 * 2 * this.N);
    if (k0 < 1 || k0 >= 2 * this.N) throw new RangeError(`p₀·2N = ${k0} is not a valid interior state`);
    return solveWFMarkov(this.N, k0);
  }
}
