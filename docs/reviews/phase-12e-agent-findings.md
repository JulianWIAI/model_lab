# Phase 12e Agent Findings

**Reviewer**: Independent review agent (R11)
**Date**: 2026-10-18
**Scope**: All files changed between `phase-12d` and HEAD (commits 9971586..647a6aa)

## Findings

### F1 [LOW] SIR `finalSize` bracket comment is misleading

**File**: `js/benches/biology/ecology/sir/SIRModel.js` lines 76-77

The comment says:
```
// g(1-) > 0 (since exp(-R0*(1-eps)) ≈ 0 for large R0, so g ≈ 1 - eps - 1 = -eps)
// Actually g approaches 0 from below as r → 1 for large R0.
```

The comment first claims g(1-) > 0, then immediately contradicts itself saying "Actually g approaches 0 from below." In practice, for R0 >= 50, `g(hi)` is slightly negative (~-1e-15) due to floating point, so the bracket `[lo, hi]` fails the sign check. The fallback at line 89 correctly returns `hi` in this case.

The bracket is mathematically valid for R0 in [1, ~45] and the fallback handles R0 > 45 correctly, returning 1-1e-15 which has residual < 1e-15. No code change needed, but the comments could be clearer.

**Severity**: LOW (comments only, no functional bug)

### F2 [LOW] fitMM tolerance could be tighter for noise-free data

**File**: `tests/biology/enzyme-kinetics.test.js` lines 44-57

The test uses 10% tolerance (Km=0.5 +/- 0.05, Vmax=10 +/- 1.0) for noise-free synthetic data. On noise-free data, LM should converge to machine precision. Verified: actual fit gives Km and Vmax matching to < 1e-10. The 10% tolerance is extremely generous.

However, the test comment says "Formula status: anchor-derived" and the tolerance is a design choice (10% of true value). This is acceptable as a design tolerance but could miss regressions that produce answers within 10% but far from machine precision.

**Severity**: LOW (test passes correctly; tolerance is conservative but justified as design choice)

### F3 [LOW] Dihybrid phenotype labels fall through to fallback colours

**File**: `js/benches/biology/genetics/mendel/MendelView.js` lines 101-121

The explicit colour map only covers monohybrid labels: `A_`, `AA`, `aa`, `intermediate`, `both expressed`. Dihybrid labels (`A_ B_`, `A_ bb`, `aa B_`, `aa bb`) are not in the map and fall through to the fallback array. This works correctly -- the 4 fallback colours are distinct. But if more phenotype labels are added in the future, colours could collide.

**Severity**: LOW (works correctly for all current cross types)

### F4 [INFO] SIR `update()` is empty -- no auto-stepping

**File**: `js/benches/biology/ecology/sir/SIRBench.js` line 76-78

`update(_dt)` is empty, so the SIR bench never auto-steps. The user must press "Run" to see the epidemic curve. This is intentional (Run replays the full simulation synchronously), but differs from other benches that auto-animate.

**Severity**: INFO (design choice, documented in comment)

### F5 [INFO] Chi-square quantile q(df=1, p=0.999) = 10.83

**File**: `tests/biology/mendel.test.js` line 182

Verified: q(chi2(1), 0.999) = 10.828 from NIST/Sematech chi-square table. The value 10.83 is correct to 2 decimal places. The comment cites "standard chi-square table, unverified from primary source" -- this is now verified.

**Severity**: INFO (correct)

### F6 [INFO] HW Brent equilibrium test bracket is safe

**File**: `tests/biology/hardy-weinberg.test.js` lines 197-216

The bracket [0.01, 0.99] is verified safe for the overdominance case (wAA=1, wAa=1.5, waa=0.8): g(0.01) = +0.0084, g(0.99) = -0.0048, opposite signs confirmed. The mutation-selection bracket [0.5, 0.999999] is also valid.

**Severity**: INFO (correct)

## Summary

| ID | Severity | Status |
|----|----------|--------|
| F1 | LOW | Comment-only; no code fix needed |
| F2 | LOW | Conservative tolerance; acceptable |
| F3 | LOW | Works correctly for all current cross types |
| F4 | INFO | Design choice |
| F5 | INFO | Verified correct |
| F6 | INFO | Verified correct |

**No HIGH findings.** All code changes are functionally correct. The SIR `finalSize` fix resolves a real crash for large R0. Test tolerances are justified. The harness rewrite is comprehensive.
