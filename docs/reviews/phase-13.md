# Phase 13 Review

## Section 0: Baseline and summary

### Baseline

| Tag | Commit | Tests | Notes |
|---|---|---|---|
| phase-12e | 633fd45 | 1231 | Phase 13 baseline |
| phase-13 | 01a045f | 1331 | Phase 13 complete (+100 tests, 7 benches) |

### Tests added

| # | Bench | File | Tests | R13 mutants | R16 tol import |
|---|---|---|---|---|---|
| 1 | mandelbrot | tests/math/mandelbrot.test.js | 15 | 3 | Yes |
| 2 | lyapunov | tests/math/lyapunov.test.js | 11 | 3 | Yes |
| 3 | ising-scaling | tests/physics/ising-scaling.test.js | 18 | 2 | Yes |
| 4 | clausius-clapeyron | tests/chemistry/clausius-clapeyron.test.js | 11 | 2 | Yes |
| 5 | mechanism-design | tests/economics/mechanism-design.test.js | 15 | 2 | Yes |
| 6 | bayesian-cognitive | tests/psychology/bayesian-cognitive.test.js | 13 | 2 | Yes |
| 7 | matching-law | tests/psychology/matching-law.test.js | 17 | 1 | Yes |
| **Total** | | | **100** | **15** | **7/7** |

(1231 + 100 = 1331 at phase-13. 0 failures.)

---

## Section 1: Commits

| # | Bench | Commit | Tests added |
|---|---|---|---|
| 1 | mandelbrot | `41e517c` | +15 |
| 2 | lyapunov | `091a6e9` | +11 |
| 3 | ising-scaling | `e615baa` | +18 |
| 4 | clausius-clapeyron | `78ca927` | +11 |
| 5 | mechanism-design | `6bb83ea` | +15 |
| 6 | bayesian-cognitive | `53d8ccc` | +13 |
| 7 | matching-law | `01a045f` | +17 |

---

## Section 2: R12 Audit

**PRESENT: 100, WEAK: 0, MISSING: 0**

All 100 tests verified present and passing.

---

## Section 3: R14 Coverage

Each bench covers:
- Deterministic formula checks (exact values with FP-limit tolerances)
- Edge cases and domain validation
- Monte Carlo verification where applicable (MC with seeded PRNG, tolerance = 4*SE)
- R13 mutant detection (wrong-sign, wrong-exponent, wrong-formula variants)

---

## Section 4: R9 Visual Checks

| Bench | Smoke (light/1280) | Smoke (dark/400) | Flags |
|---|---|---|---|
| mandelbrot | ok | ok | 0 |
| lyapunov | ok | ok | 0 |
| ising-scaling | ok | ok | 0 |
| clausius-clapeyron | ok | ok | 0 |
| mechanism-design | ok | ok | 0 |
| bayesian-cognitive | ok | ok | 0 |
| matching-law | ok | ok | 0 |

All 7 benches pass all 4 viewports (light/1280, light/400, dark/1280, dark/400) with no flags.

---

## Section 5: R16 Tolerance Migration

All tolerances live in `tools/tolerances.mjs`. Phase 13 additions:

| Constant | Value | Bench | Derivation |
|---|---|---|---|
| MANDELBROT_EXACT_TOL | 1e-10 | mandelbrot | FP limit for integer iteration counts |
| MANDELBROT_LAVAURS_TOL | 0.5 | mandelbrot | Asymptotic error O(sqrt(eps)); cited UNVERIFIED |
| MANDELBROT_R13_GAP | 999 | mandelbrot | Wrong-radius escape difference |
| LYAPUNOV_STABLE_TOL | 1e-4 | lyapunov | Benettin residual ~1e-7; margin 1e-4 |
| LYAPUNOV_R4_TOL | 1e-3 | lyapunov | O(1/n) correction ~1e-5 for n=50000 |
| LYAPUNOV_QUAD_TOL | 1e-3 | lyapunov | Trapezoidal error ~1e-4 for 100001 pts |
| LYAPUNOV_R13_GAP | 100 | lyapunov | Cumulative vs average gap |
| ISING_EXACT_TOL | 1e-10 | ising-scaling | FP limit for 2^16 enumeration |
| ISING_YANG_TOL | 1e-12 | ising-scaling | Yang analytical formula FP limit |
| ISING_L4_M_T25 | 0.7647123932 | ising-scaling | Exact L=4 enumeration anchor |
| ISING_L4_U_T25 | 0.5815276591 | ising-scaling | Exact L=4 enumeration anchor |
| ISING_L4_M_TC | 0.8438604448 | ising-scaling | Exact L=4 enumeration anchor |
| ISING_L4_U_TC | 0.6171993184 | ising-scaling | Exact L=4 enumeration anchor |
| ISING_YANG_M_T1 | 0.9992757519570612 | ising-scaling | Yang formula anchor |
| ISING_YANG_M_T2 | 0.9113193778774960 | ising-scaling | Yang formula anchor |
| ISING_R13_PADD_GAP | 0.1 | ising-scaling | Wrong p_add gap |
| ISING_R13_OPEN_GAP | 0.05 | ising-scaling | Wrong BC gap |
| CC_R_IDENTITY_TOL | 2e-10 | clausius-clapeyron | R rounding: 8.314462618 vs exact 9-digit |
| CC_DPDT_TOL | 1e-3 | clausius-clapeyron | Deterministic formula FP |
| CC_P363_ANCHOR | 70629.82041 | clausius-clapeyron | Closed-form P(363.15 K) anchor |
| CC_P363_REL_TOL | 1e-6 | clausius-clapeyron | Relative tolerance for P anchor |
| CC_RK4_RATIO_LO/HI | 14/18 | clausius-clapeyron | RK4 order-4 h-halving bounds |
| CC_TB_RECOVERY_TOL | 0.001 | clausius-clapeyron | Round-trip T_b bisection tolerance |
| MD_EXACT_TOL | 1e-10 | mechanism-design | FP limit for revenue formula |
| MD_MC_NTRIALS | 100000 | mechanism-design | MC trial count |
| MD_MC_SEED | 31415 | mechanism-design | RNG seed (no reserve) |
| MD_MC_RESERVE_SEED | 31416 | mechanism-design | RNG seed (with reserve) |
| MD_SD_REL_TOL | 0.10 | mechanism-design | 10% relative SD check |
| MD_BK_GAP | 0.08 | mechanism-design | Bulow-Klemperer gap (1/12 ≈ 0.0833) |
| MD_R13_VV_GAP | 0.3 | mechanism-design | Wrong virtual value R13 gap |
| BC_MVN_TOL | 1e-10 | bayesian-cognitive | MVN formula FP limit |
| BC_QUAD_TOL | 1e-9 | bayesian-cognitive | Quadrature vs MVN agreement |
| BC_REVIEWER_APPROX | 0.9860 | bayesian-cognitive | Reviewer formula anchor |
| BC_R13_PRIOR_GAP | 1e-4 | bayesian-cognitive | Omitted prior precision gap |
| BC_R13_FUSION_GAP | 1.9 | bayesian-cognitive | Equal-weight vs precision fusion gap |
| ML_EXACT_TOL | 1e-10 | matching-law | FP limit for algebraic results |
| ML_MEL_SEED | 11111 | matching-law | Melioration MC seed |
| ML_MEL_NRUNS | 100 | matching-law | Melioration MC run count |
| ML_UNDERMATCHING_GAP | 0.5 | matching-law | Under-matching gap (strict - under at R=4) |
| ML_R13_EXPONENT_GAP | 0.5 | matching-law | Wrong exponent R13 gap |

---

## Section 6: R17 Smoke-Controls

| Bench | Controls | Active | Disabled | Excepted | Status |
|---|---|---|---|---|---|
| mandelbrot | 4 | 4 | 0 | 0 | PASS |
| lyapunov | 2 | 2 | 0 | 0 | PASS |
| ising-scaling | 2 | 2 | 0 | 0 | PASS |
| clausius-clapeyron | 2 | 2 | 0 | 0 | PASS |
| mechanism-design | 2 | 2 | 0 | 0 | PASS |
| bayesian-cognitive | 3 | 3 | 0 | 0 | PASS |
| matching-law | 2 | 2 | 0 | 0 | PASS |

---

## Section 7: SOURCES.md

All 7 benches have entries in docs/SOURCES.md with:
- Formula derivation status (anchor-derived, cited, or UNVERIFIED)
- Paper citations (all cited, not fetched)
- UNVERIFIED items flagged: Mandelbrot Lavaurs asymptotic, CC DH_vap, ML empirical a range

---

## Section 8: Known Issues

- supply-demand smoke BLANK: pre-existing issue, not a Phase 13 regression.
- Lavaurs (1989) escape-count asymptotic: CITED NOT FETCHED, UNVERIFIED.
- DH_vap(water) = 40660 J/mol: NIST fetch attempted but did not return value; UNVERIFIED.
- Empirical matching exponent a ≈ 0.7-0.9: UNVERIFIED (varies by study).

---

## Summary

Phase 13 adds 7 benches across 5 subjects (math, physics, chemistry, economics, psychology) with 100 new tests (total: 1331), 15 R13 mutant tests, all tolerances from tolerances.mjs (R16), all smoke tests passing (R9), and all controls verified (R17). One commit per bench, SOURCES.md updated per bench.
