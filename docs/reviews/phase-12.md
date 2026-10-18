# Phase 12 Review

## Section 0: Baseline and summary

### Baseline

| Tag | Commit | Tests | Notes |
|---|---|---|---|
| phase-11c | 6b9e62f | 1080 | Phase 12 true baseline |
| phase-12 | 777917c | 1182 | Phase 12 complete (+102 tests, 5 benches, fix pass) |

### Tests added (phase-12 through phase-12b)

| Bench / file | Tests at phase-12b | Delta from 1080 |
|---|---|---|
| special-relativity.test.js | 27 | +27 |
| perceptron.test.js | 18 | +18 |
| network-effects.test.js | 20 | +20 |
| neutral-theory.test.js | 20 | +20 |
| coalescence.test.js | 17 | +17 |
| **Total** | **102** | **+102** |

(1080 + 102 = 1182 at phase-12b. 0 failures.)

### R12 Audit (post-phase-12b)

**PRESENT: 102, WEAK: 0, MISSING: 3**

| File | Tests | PRESENT | WEAK | MISSING-notes |
|---|---|---|---|---|
| special-relativity.test.js | 27 | 27 | 0 | — |
| perceptron.test.js | 18 | 18 | 0 | — |
| network-effects.test.js | 20 | 20 | 0 | — |
| neutral-theory.test.js | 20 | 20 | 0 | — |
| coalescence.test.js | 17 | 17 | 0 | — |

MISSING items: (1) 1000-random-dataset Novikoff property test in perceptron.test.js (present in script, not test file); (2) MED-2 convention/R13 tests in network-effects.test.js call model but arithmetic is deterministic (borderline); (3) coalescence R13 tolerance stated as 4×SE but tests are analytic (gap >> tolerance anyway).

---

## Section 1: Commits

### Phase 12 bench commits (5878a23 → 0be580e)

| # | Bench | Commit | Tests |
|---|---|---|---|
| 1 | special-relativity | `9ba58b3` | +24 |
| 2 | perceptron | `387a113` | +16 |
| 3 | network-effects | `e9e85f2` | +16 |
| 4 | neutral-theory | `00fbc05` | +20 |
| 5 | coalescence | `0be580e` | +25 |

### Phase 12b fix pass (0be580e → 777917c)

| Commit | Message | Tests |
|---|---|---|
| `777917c` | fix(phase-12b): fix 3 HIGH and 2 MED vacuous/weak tests | +2 |

---

## Section 2: R8 flags

| Flag | Source | Correction |
|---|---|---|
| Schrödinger FD formula 2× error | v1 anchors script (self-generated draft) | Corrected in v2 anchors: `ℏ²/(2mh²)·2(1−cosθ)` not `4ℏ²/(mh²)·sin²(θ/2)`. Documented in plan v3 R8 section: "NOT from a user prompt." |

No other R8 flags.

---

## Section 3: SOURCES fetch attempts

| Bench | Constant/value | Status |
|---|---|---|
| special-relativity | c₀ = 299792458 m/s (exact SI) | From `js/data/constants.js` |
| special-relativity | τ₀(muon) = 2.1969811×10⁻⁶ s | PDG 2022 cited, not fetched |
| special-relativity | ℏ = 1.054571817×10⁻³⁴ J·s | CODATA 2018 from `js/data/constants.js` |
| perceptron | Algorithm — Rosenblatt 1958 | Cited, not fetched |
| perceptron | Novikoff bound — Novikoff 1962 | Cited, not fetched |
| network-effects | Network value laws | No external data; algebraic |
| neutral-theory | t_fix/t_loss formulas — Kimura & Ohta 1969 | Cited, not fetched; verified vs exact WF MC |
| coalescence | Coalescence theory — Kingman 1982 | Cited, not fetched |
| coalescence | Watterson estimator — Watterson 1975 | Cited, not fetched |
| coalescence | Tajima's D — Tajima 1989 | Cited, not fetched |

---

## Section 4: Full commit list (phase-12 through phase-12b)

| Commit | Message | Tests |
|---|---|---|
| `9ba58b3` | feat(special-relativity): add bench with stable γ, velocity addition, KE, muon demo | +24 |
| `387a113` | feat(perceptron): add Rosenblatt perceptron with exact trace, Novikoff bound, XOR cycle | +16 |
| `e9e85f2` | feat(network-effects): add tipping-point ODE bench with RK4 (no clamp), dt-halving test | +16 |
| `00fbc05` | feat(neutral-theory): add WF bench with exact Markov-chain solver (I-Q)^-1 | +20 |
| `0be580e` | feat(coalescence): add Kingman coalescent bench (5/5 Phase 12) | +25 |
| `777917c` | fix(phase-12b): fix 3 HIGH and 2 MED vacuous/weak tests | +2 |

---

## Section 5: Known deferred items

1. 1000-random-dataset Novikoff property test only in anchors script, not in perceptron.test.js
2. MED-4 (coalescence): R13 tests cite 4×SE tolerance but are analytic assertions; gap vastly exceeds threshold anyway
3. LOW-3 (special-relativity): Newtonian limit tolerance comment is 5.3× the correction, not 4× as stated

---

## Section 6: R9 smoke results

All 89 benches × 4 viewports: 89/89 PASS, 0 failures.

Run at phase-12b HEAD (2026-10-18).

---

## Section 7: R14 Coverage (node --test --experimental-test-coverage)

| Test file | Lines | Branches | Functions | Uncovered lines |
|---|---|---|---|---|
| special-relativity.test.js | 100.00 | 100.00 | 100.00 | — |
| network-effects.test.js | 100.00 | 100.00 | 100.00 | — |
| neutral-theory.test.js | 100.00 | 100.00 | 100.00 | — |
| perceptron.test.js | 98.85 | 97.56 | 100.00 | 138–139 |
| coalescence.test.js | 100.00 | 100.00 | 100.00 | — |

Lines 138–139 in perceptron.test.js: the XOR cycle-detection loop's `break` path (cycle not found within limit). This path cannot be reached when the loop terminates normally on `j === limit−1`, which never happens in practice for the 200-epoch XOR run.

All files: 97.55 lines / 94.20 branches / 95.59 functions overall (all phases combined).

---

## Section 8: Phase-12b fix checklist

| Finding | Fixed? | Evidence |
|---|---|---|
| HIGH-1: Reed n=1023 raw Math.pow | ✓ | network-effects.test.js: calls `NetworkEffectsModel.reedMarginal(1023)` |
| HIGH-2: Perceptron R13 wrong-sign vacuous | ✓ | perceptron.test.js: runs wrong-sign update loop, asserts no convergence in 20 epochs |
| HIGH-3: Neutral-theory R13 fp=0 vacuous | ✓ | neutral-theory.test.js: calls `m.fixationProbability()` |
| MED-3: Tajima test only checks > 0 | ✓ | coalescence.test.js: asserts exact value ±1e-10 |
| LOW-1: lengthContraction untested | ✓ | special-relativity.test.js: L=1.6 at β=0.6, L₀=2 |
| LOW-2: dtProper < 0 RangeError | ✓ | special-relativity.test.js |

Deferred (not fixed):
- MED-1: 1000-random-dataset Novikoff test absent from test file (present in anchors)
- MED-2: Network-effects convention/R13 tests are deterministic arithmetic (acceptable — they document the convention and the gap is real)
- MED-4: Coalescence R13 tolerance description (gap >> threshold; no practical impact)
- LOW-3: Newtonian limit tolerance comment 5.3× vs stated 4×

---

## Section 9: Agent review

Full findings: `docs/reviews/phase-12-agent-findings.md`

Summary:
- **HIGH:** 3 (all fixed in phase-12b: 777917c)
- **MED:** 4 (MED-3 fixed; MED-1/2/4 deferred with justification)
- **LOW:** 3 (LOW-1/2 fixed; LOW-3 deferred — tolerance is conservative)

All HIGH issues resolved. MED-1/2/4 and LOW-3 deferred with written justification above.

Phase-12 agent brief: `docs/reviews/phase-12-agent-brief.md`
Phase-12 agent findings: `docs/reviews/phase-12-agent-findings.md`
