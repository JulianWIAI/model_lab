/**
 * tolerances.mjs — shared tolerance constants for Phase 12 tests and anchors.
 *
 * R16: Tolerances in test files and anchors scripts come from this module.
 * Mutation-check gaps use the same constants.
 *
 * Usage:
 *   import { derivedTol, WF_N25_K5_TFIX, ... } from '../../tools/tolerances.mjs';
 */

/**
 * Derive stochastic tolerance: multiplier × exactSD / sqrt(nTrials).
 * @param {number} exactSD   analytic standard deviation of the statistic
 * @param {number} nTrials   number of simulation trials
 * @param {number} multiplier  coverage factor (default 4 → ≈99.99% Chebyshev)
 */
export function derivedTol(exactSD, nTrials, multiplier = 4) {
  return multiplier * exactSD / Math.sqrt(nTrials);
}

// ── Neutral theory: exact WF Markov-chain anchors ────────────────────────────
// Computed once via solveWFMarkov(25,5) and solveWFMarkov(50,10).

/** Exact conditional mean fixation time: N=25, k₀=5, p₀=0.1 */
export const WF_N25_K5_TFIX  = 92.8307849;
/** Exact conditional mean loss time: N=25, k₀=5, p₀=0.1 */
export const WF_N25_K5_TLOSS = 24.3271933;
/** Exact conditional mean fixation time: N=50, k₀=10, p₀=0.1 */
export const WF_N50_K10_TFIX  = 187.4257380;
/** Exact conditional mean loss time: N=50, k₀=10, p₀=0.1 */
export const WF_N50_K10_TLOSS = 49.6798772;

// ── Coalescence: analytic anchors ────────────────────────────────────────────
// n=10, N_e=1000.

/** Expected T_MRCA (generations): n=10, N_e=1000 */
export const COAL_N10_NE1000_TMRCA = 3600.0;
/** Analytic SD(T_MRCA): sqrt(Σ E[T_k]²) */
export const COAL_N10_NE1000_SD    = 2152.339982;
/** H_9 = 1 + 1/2 + 1/3 + ... + 1/9 */
export const H9 = 1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 + 1/7 + 1/8 + 1/9;

// ── Mandelbrot: deterministic tolerances ─────────────────────────────────────

/** Deterministic tolerance for exact iteration counts (integer result) */
export const MANDELBROT_EXACT_TOL = 1e-10;

/** Lavaurs 1989 escape-count asymptotic: |n*sqrt(eps) - pi| <= this value.
 *  The asymptotic has error O(sqrt(eps)); 0.5 is generous for eps <= 0.01.
 *  CITED NOT FETCHED, UNVERIFIED. */
export const MANDELBROT_LAVAURS_TOL = 0.5;

/** R13 wrong-radius gap: correct(maxIter=1000) - wrong(escapes quickly) >= 999 */
export const MANDELBROT_R13_GAP = 999;
