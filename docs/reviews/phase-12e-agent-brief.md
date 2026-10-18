# Phase 12e Agent Review Brief

**Agent identity**: You are an independent reviewer. Your job is to find bugs, incorrect formulas, untested edge cases, and rule violations in the phase-12e changes. Be adversarial.

**Scope**: Review all files changed between the `phase-12d` tag and HEAD (commits 9971586..647a6aa).

## Changed files

### Bench/model files
1. `js/benches/biology/biochemistry/enzyme-kinetics/EnzymeKineticsBench.js` — Fit button now stores `_fitResult`; draw() passes it to view for overlay
2. `js/benches/biology/biochemistry/enzyme-kinetics/EnzymeKineticsView.js` — Added `fitResult` parameter to `draw()` and `_drawMM()`; green dashed fit curve overlay
3. `js/benches/biology/ecology/sir/SIRBench.js` — Run button now calls `model.reset()` then steps until I < 1e-6; `update()` emptied (no auto-stepping)
4. `js/benches/biology/ecology/sir/SIRModel.js` — `finalSize` getter Brent bracket changed from `[1e-9, 1-1e-9]` to `[1/(R0+1), 1-1e-15]` with fallback for sign mismatch
5. `js/benches/biology/genetics/mendel/MendelBench.js` — Cross button increments `model.seed += 1`
6. `js/benches/biology/genetics/mendel/MendelView.js` — Explicit phenotype colour map: A_=blue, intermediate=purple, both_expressed=orange, aa=red; colour legend below grid
7. `js/benches/math/probability/central-limit/CentralLimitBench.js` — Run button increments `model.seed += 1`; seed readout added

### Test files
8. `tests/biology/enzyme-kinetics.test.js` — New: fitMM recovers Km=0.5/Vmax=10 from synthetic data (10% tolerance); R13 mutant: all-zero v returns null/NaN
9. `tests/biology/mendel.test.js` — Chi-square threshold changed to q(df=1, p=0.999)=10.83; Aa colour distinctness test across 3 dominance modes
10. `tests/biology/hardy-weinberg.test.js` — Tick-rate ratio test (1:10:100 speed); 2 Brent equilibrium tests (overdominance + mutation-selection balance)

### Other
11. `tests/inert-controls.json` — 4 entries: orbitals l=0, enzyme-kinetics [I], enzyme-kinetics Ki, mendel Litter size
12. `tools/smoke-controls.mjs` — Full R17 harness rewrite with native value setter, canvas hash, button group handling, inventory completeness, --self-test

## Science of each changed bench

### Enzyme kinetics (Michaelis-Menten)
- **Formula**: v = Vmax*[S] / (Km + [S])
- **Competitive inhibition**: apparent Km multiplied by alpha = 1 + [I]/Ki; Vmax unchanged
- **LM fitting**: Levenberg-Marquardt minimises sum of (v_obs - v_pred)^2; recovers Km, Vmax
- **Key check**: fitMM on noise-free synthetic data must recover true parameters exactly

### SIR epidemic model
- **Equations**: dS/dt = -beta*S*I, dI/dt = beta*S*I - gamma*I, dR/dt = gamma*I
- **R0 = beta/gamma**; herd immunity threshold h* = 1 - 1/R0
- **Final-size relation**: r_inf = 1 - exp(-R0 * r_inf); solved via Brent root finding
- **Key check**: For large R0 (e.g. 100), the bracket [1e-9, 1-1e-9] fails because g(1e-9) and g(1-1e-9) have the same sign. New bracket [1/(R0+1), 1-1e-15] is valid because g(1/(R0+1)) < 0 when R0 > 1.

### Mendelian genetics
- **Punnett square**: gamete frequencies product; 3:1 (complete), 1:2:1 (incomplete/codominance)
- **Chi-square**: chi2 = sum((O-E)^2 / E); p-value via upper incomplete gamma
- **Key check**: Chi-square threshold 10.83 = q(chi2(1), 0.999) from standard chi-square tables

### Hardy-Weinberg equilibrium
- **Recursion**: p' = (p^2*wAA + p*q*wAa) / wBar; generation counter is integer
- **Overdominance equilibrium**: p* = (wAa - waa) / (2*wAa - wAA - waa) for symmetric case
- **Mutation-selection balance (recessive)**: q_hat = sqrt(mu/s)
- **Key check**: equilibrium() must match independent Brent root of g(p) = f(p) - p = 0

## Questions for the reviewer

1. Is the SIR `finalSize` bracket `[1/(R0+1), 1-1e-15]` mathematically valid for all R0 > 1? Prove that g(lo) < 0.
2. Does the fallback in `finalSize` (when glo*ghi > 0) return a sensible value?
3. Is the enzyme-kinetics fitMM tolerance of 10% justified for noise-free data? Should it be tighter?
4. Are there missing edge-case tests for any changed model?
5. Does the chi-square quantile q(df=1, p=0.999) = 10.83 match the standard table? (Answer: yes, from NIST tables.)
6. In the HW Brent equilibrium test, is the bracket [0.01, 0.99] safe? Could g(0.01) and g(0.99) have the same sign?
7. Does `MendelView._phenoColorMap` handle dihybrid phenotype labels correctly (e.g. A_B_, A_bb, aaB_, aabb)?

## Files to examine

- `js/benches/biology/ecology/sir/SIRModel.js` (lines 69-92)
- `js/benches/biology/biochemistry/enzyme-kinetics/EnzymeKineticsBench.js`
- `js/benches/biology/biochemistry/enzyme-kinetics/EnzymeKineticsView.js`
- `js/benches/biology/genetics/mendel/MendelView.js`
- `tests/biology/enzyme-kinetics.test.js`
- `tests/biology/hardy-weinberg.test.js`
- `tests/biology/mendel.test.js`
- `tests/inert-controls.json`
- `tools/smoke-controls.mjs`
