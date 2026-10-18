/**
 * CoalescenceModel — Kingman's coalescent with full genealogy.
 *
 * Waiting times (Kingman 1982):
 *   E[T_k] = 4·N_e / (k·(k−1))    [diploid]
 *   E[T_MRCA] = 4·N_e·(1 − 1/n)
 *   SD(T_MRCA) = √(Σ_{k=2}^{n} E[T_k]²)   [exponential variance]
 *
 * Watterson estimator (Watterson 1975):
 *   θ_W = S / H_{n-1}   where H_{n-1} = Σ_{i=1}^{n-1} 1/i
 *
 * Tajima D numerator (Tajima 1989):
 *   D_num = π − S/H_{n-1}   (= 0 under neutrality)
 *
 * Full genealogy simulation:
 *   1. Sample Δt_k ~ Exp(k(k-1)/(4Ne)); merge random pair
 *   2. Record pairwise coalescence times T_{ij}
 *   3. S = Poisson(μ · total_branch_length)
 *   4. π = mean pairwise distance = (1/C(n,2)) Σ_{pairs} 2μ·T_{ij}
 *
 * Science limits (before numerical limits):
 *   1. No recombination: single non-recombining locus.
 *   2. Infinite-sites model: each mutation hits a unique site.
 *   3. Constant Ne: no population size changes or bottlenecks.
 *   4. Diploid, non-overlapping generations.
 *
 * References:
 *   Kingman, J. F. C. (1982). Stoch. Proc. Appl. 13:235–248.
 *   Watterson, G. A. (1975). Theor. Pop. Biol. 7:256–276.
 *   Tajima, F. (1989). Genetics 123:585–595. All cited, not fetched.
 */

/**
 * Expected waiting time with k lineages (diploid).
 * @param {number} k  number of lineages
 * @param {number} Ne effective population size
 */
export function expectedTk(k, Ne) { return 4 * Ne / (k * (k - 1)); }

/**
 * Expected T_MRCA (telescoping sum).
 * @param {number} n  sample size
 * @param {number} Ne effective population size
 */
export function expectedTMRCA(n, Ne) { return 4 * Ne * (1 - 1 / n); }

/**
 * Analytic SD(T_MRCA) = √(Σ_{k=2}^{n} E[T_k]²).
 * Uses Var(T_k) = E[T_k]² (exponential distribution).
 */
export function sdTMRCA(n, Ne) {
  let v = 0;
  for (let k = 2; k <= n; k++) v += expectedTk(k, Ne) ** 2;
  return Math.sqrt(v);
}

/** H_{m} = Σ_{i=1}^{m} 1/i */
export function harmonicNumber(m) {
  let h = 0; for (let i = 1; i <= m; i++) h += 1 / i; return h;
}

/** a₂(m) = Σ_{i=1}^{m} 1/i² */
export function sumOfSquaredHarmonics(m) {
  let s = 0; for (let i = 1; i <= m; i++) s += 1 / (i * i); return s;
}

/**
 * Analytic variance of S (segregating sites) under infinite-sites / Kingman coalescent.
 * Var(S) = θ·a₁ + θ²·a₂  where a₁ = H_{n-1}, a₂ = Σ_{i=1}^{n-1} 1/i²
 * (Watterson 1975; Tajima 1983 eq. 3)
 * @param {number} theta  4·N_e·μ
 * @param {number} n      sample size
 */
export function varS(theta, n) {
  const a1 = harmonicNumber(n - 1);
  const a2 = sumOfSquaredHarmonics(n - 1);
  return theta * a1 + theta * theta * a2;
}

/**
 * Analytic variance of π (mean pairwise differences) under Kingman's coalescent.
 * Var(π) = θ(n+1)/(3(n-1)) + 2θ²(n²+n+3)/(9n(n-1))
 * (Tajima 1983 eq. 16)
 * @param {number} theta  4·N_e·μ
 * @param {number} n      sample size
 */
export function varPi(theta, n) {
  return theta * (n + 1) / (3 * (n - 1)) + 2 * theta * theta * (n * n + n + 3) / (9 * n * (n - 1));
}

/** Watterson estimator θ_W = S / H_{n-1}. */
export function wattersonEstimator(S, n) { return S / harmonicNumber(n - 1); }

/** Tajima D numerator = π − S/H_{n-1}. */
export function tajimaNumerator(pi, S, n) { return pi - S / harmonicNumber(n - 1); }

export class CoalescenceModel {
  /**
   * @param {{ n?: number, Ne?: number, mu?: number }} params
   */
  constructor({ n = 10, Ne = 1000, mu = 1e-5 } = {}) {
    if (n < 2) throw new RangeError(`n must be ≥ 2; got ${n}`);
    if (Ne <= 0) throw new RangeError(`N_e must be > 0; got ${Ne}`);
    if (mu < 0)  throw new RangeError(`μ must be ≥ 0; got ${mu}`);
    this.n  = n;
    this.Ne = Ne;
    this.mu = mu;
  }

  get theta() { return 4 * this.Ne * this.mu; }

  expectedTMRCA() { return expectedTMRCA(this.n, this.Ne); }
  sdTMRCA()       { return sdTMRCA(this.n, this.Ne); }

  /** Expected number of segregating sites: θ·H_{n-1}. */
  expectedS() { return this.theta * harmonicNumber(this.n - 1); }

  /** Expected mean pairwise differences: θ. */
  expectedPi() { return this.theta; }
}
