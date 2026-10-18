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

// ── Lyapunov: tolerances ─────────────────────────────────────────────────────

/** Benettin tolerance for stable cycles (r=2.5, 3.2, 3.4) with n=10000+.
 *  Observed errors 3e-8 to 2e-7; 1e-4 gives ample margin. */
export const LYAPUNOV_STABLE_TOL = 1e-4;

/** Benettin tolerance for r=4 chaotic regime, n=50000.
 *  O(1/n) correction C/n ~ 0.5/50000 = 1e-5; 1e-3 is conservative. */
export const LYAPUNOV_R4_TOL = 1e-3;

/** Quadrature tolerance for integral_0^1 ln|4cos(pi*theta)| dtheta = ln(2).
 *  Trapezoidal with 100001 points; error ~1e-4. Use 1e-3 as tolerance. */
export const LYAPUNOV_QUAD_TOL = 1e-3;

/** R13 cumulative vs average gap must exceed this */
export const LYAPUNOV_R13_GAP = 100;

// ── Ising scaling: tolerances ────────────────────────────────────────────────

/** Exact L=4 enumeration tolerance (deterministic, FP limit) */
export const ISING_EXACT_TOL = 1e-10;

/** Yang formula tolerance (analytical, FP limit) */
export const ISING_YANG_TOL = 1e-12;

/** Anchor values for exact L=4 enumeration */
export const ISING_L4_M_T25 = 0.7647123932;
export const ISING_L4_U_T25 = 0.5815276591;
export const ISING_L4_M_TC = 0.8438604448;
export const ISING_L4_U_TC = 0.6171993184;

/** Yang anchor values */
export const ISING_YANG_M_T1 = 0.9992757519570612;
export const ISING_YANG_M_T2 = 0.9113193778774960;

/** R13 wrong p_add gap must exceed this */
export const ISING_R13_PADD_GAP = 0.1;

/** R13 open BC gap must exceed this */
export const ISING_R13_OPEN_GAP = 0.05;

// ── Clausius-Clapeyron: tolerances ───────────────────────────────────────────

/** R = N_A * k_B identity check tolerance.
 *  R_stored=8.314462618 is rounded to 9 sig figs from exact 8.31446261815324;
 *  diff ~ 1.53e-10, so use 2e-10 as tolerance. */
export const CC_R_IDENTITY_TOL = 2e-10;

/** dP/dT at T_b tolerance (Pa/K) -- deterministic formula */
export const CC_DPDT_TOL = 1e-3;

/** P(363.15K) closed-form anchor value */
export const CC_P363_ANCHOR = 70629.82041;

/** P(363.15K) relative tolerance */
export const CC_P363_REL_TOL = 1e-6;

/** RK4 h-halving ratio range [lo, hi] (order 4 -> 2^4 = 16) */
export const CC_RK4_RATIO_LO = 14;
export const CC_RK4_RATIO_HI = 18;

/** Round-trip T_b recovery tolerance (K) */
export const CC_TB_RECOVERY_TOL = 0.001;

// ── Mechanism design (Myerson): tolerances ─────────────────────────────────

/** Deterministic tolerance for exact revenue formulas (FP limit) */
export const MD_EXACT_TOL = 1e-10;

/** Number of MC trials for first-price auction tests */
export const MD_MC_NTRIALS = 100000;

/** RNG seed for first-price no-reserve MC */
export const MD_MC_SEED = 31415;

/** RNG seed for first-price with-reserve MC */
export const MD_MC_RESERVE_SEED = 31416;

/** Relative tolerance for MC SD check (10%) */
export const MD_SD_REL_TOL = 0.10;

/** Bulow-Klemperer gap: R_3(0) - R_2(1/2) = 1/2 - 5/12 = 1/12 ≈ 0.0833 */
export const MD_BK_GAP = 0.08;

/** R13 wrong virtual value gap: correct reserve yields R=5/12, wrong yields R=0 */
export const MD_R13_VV_GAP = 0.3;

// ── Bayesian cognitive (causal inference): tolerances ──────────────────────

/** MVN formula tolerance (deterministic, FP limit) */
export const BC_MVN_TOL = 1e-10;

/** Quadrature vs MVN agreement tolerance (trapezoidal, 10000 pts, range ±500) */
export const BC_QUAD_TOL = 1e-9;

/** Reviewer formula approximate value P(C=1|σ=1,σs=100,x1=x2=0) ≈ 0.9860 */
export const BC_REVIEWER_APPROX = 0.9860;

/** R13 gap: omitting prior precision from fused estimate (σs=100, x1=2,x2=3) */
export const BC_R13_PRIOR_GAP = 1e-4;

/** R13 gap: equal-weight vs precision-weighted fusion (σ1=1,σ2=3,x1=0,x2=5) */
export const BC_R13_FUSION_GAP = 1.9;

// ── Matching law: tolerances ───────────────────────────────────────────────

/** Deterministic tolerance for exact algebraic results (FP limit) */
export const ML_EXACT_TOL = 1e-10;

/** RNG seed for melioration MC */
export const ML_MEL_SEED = 11111;

/** Number of MC runs for melioration convergence */
export const ML_MEL_NRUNS = 100;

/** Under-matching gap: strict(a=1) - under(a=0.8) at R1/R2=4.
 *  strict=4, under=4^0.8=3.031; gap=0.969 > 0.5 */
export const ML_UNDERMATCHING_GAP = 0.5;

/** R13 gap: a=1 fixed vs a=0.8 at R1/R2=4. Same as under-matching gap. */
export const ML_R13_EXPONENT_GAP = 0.5;
