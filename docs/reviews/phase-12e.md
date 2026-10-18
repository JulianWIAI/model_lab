# Phase 12e Review

Date: 2026-10-18
Tag: phase-12e

## Summary

Phase 12e delivers 4 implementation tasks (A1-A4) plus an independent review (A5) and quality checks (A6). Main changes: R17 harness rewrite with 6 validity improvements, 4 inert-control bug fixes, Mendel colour distinctness, HW tick-rate and Brent equilibrium tests, and a critical SIR finalSize crash fix.

## A1: R17 harness rewrite

`tools/smoke-controls.mjs` rewritten with:
1. Readout check excludes the control's own value label (not downstream)
2. Canvas check uses 2 settled RAFs after input change
3. Button groups: aria-pressed is diagnostic only; only readout/canvas count
4. Inventory completeness: all interactive elements enumerated
5. `--self-test` flag for built-in validity check
6. Native `HTMLInputElement.prototype.value` setter for reliable Playwright dispatch

**SIR finalSize crash fix** (the root cause of several harness failures): Brent bracket changed from `[1e-9, 1-1e-9]` to `[1/(R0+1), 1-1e-15]` with fallback. Old bracket failed for R0 > ~45 because both endpoints had the same sign, throwing an exception that killed the App animation loop and prevented all subsequent readout/canvas updates.

## A2: Bug fixes

- **Enzyme-kinetics Fit button**: `_fitResult` now stored and passed to view for green dashed overlay
- **SIR Run button**: Calls `model.reset()` then steps synchronously; `update()` emptied
- **Central-limit Run seed**: Each press increments `model.seed += 1`; seed readout added
- **Mendel Cross seed**: Each press increments `model.seed += 1`

Inert controls removed from exception list: enzyme-kinetics Fit, SIR Run, central-limit Run, Mendel Cross. Remaining exceptions in `tests/inert-controls.json`: orbitals l=0, enzyme-kinetics [I], enzyme-kinetics Ki, mendel Litter size.

## A3: Mendel colour distinctness + chi-square threshold

- `MendelView._phenoColorMap` now uses explicit colours: A_ (blue), intermediate (purple), both expressed (orange), aa (red)
- Colour legend drawn below Punnett grid
- Chi-square threshold in seeded-RNG test changed from 4*sqrt(2) (5.657) to q(df=1, p=0.999) = 10.83 (NIST chi-square table)
- New test: `Aa phenotype colour distinct across all three dominance modes`

## A4: Hardy-Weinberg tests

- **Tick-rate ratio**: speed 1/10/100 gives exact generation count ratio 1:10:100 (deterministic, no stochastic tolerance)
- **Brent equilibrium (overdominance)**: wAA=1, wAa=1.5, waa=0.8; Brent root matches model.equilibrium() within 1e-8
- **Brent equilibrium (mutation-selection)**: waa=0, mu=0.001; Brent root matches model.equilibrium() within 1e-8

## A5: R11 independent review

See `docs/reviews/phase-12e-agent-brief.md` and `docs/reviews/phase-12e-agent-findings.md`.

No HIGH findings. 3 LOW findings:
- F1: SIR finalSize comment is misleading (bracket valid for R0 < ~45, fallback handles R0 >= 45)
- F2: fitMM tolerance 10% is conservative for noise-free data
- F3: Dihybrid phenotype labels use fallback colours (works correctly)

## A6: Quality checks

### R12 reconcile
- `gen-test-audit.mjs` reports 1085 tests; `npm test` reports 1231
- Discrepancy (146): audit script counts test names via regex; npm test counts actual executions including subtests and parameterised tests

### R14 coverage (changed model files)
| Model file | Test file | Tests |
|------------|-----------|-------|
| SIRModel.js | sir.test.js | 6 |
| EnzymeKineticsModel.js | enzyme-kinetics.test.js | 7 |
| MendelModel.js | mendel.test.js | 16 |
| HardyWeinbergModel.js | hardy-weinberg.test.js | 18 |
| CentralLimitModel.js | central-limit.test.js | (unchanged) |

### R16 inline tolerances
All changed test files have documented tolerance rationale:
- `enzyme-kinetics.test.js`: 10% design tolerance for LM fit; 1e-10 for exact MM; 0.1% for noise-free fit recovery
- `hardy-weinberg.test.js`: 1e-12 for deterministic recursion; 1e-8 for Brent vs model comparison; 0.005/0.001 for mutation-selection balance (analytically derived)
- `mendel.test.js`: 0.001 for exact Punnett ratios; 10.83 chi-square quantile from NIST table

### Test count
1231 tests, 0 failures, 0 skipped.
