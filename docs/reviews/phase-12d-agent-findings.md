# Phase 12d Independent Review Findings

Date: 2026-10-18

## Summary

4 findings. 0 HIGH, 2 MEDIUM, 2 LOW.

## MEDIUM findings

### M1: smoke-controls waitRafs still has potential early-exit bug

**File**: `tools/smoke-controls.mjs`, function `waitRafs`

**Issue**: The current `waitRafs` implementation:
```js
async function waitRafs(page, n = 3, maxMs = 3000) {
  await page.evaluate(({ n }) =>
    new Promise(resolve => {
      let count = 0;
      function tick() { if (++count >= n) resolve(true); else requestAnimationFrame(tick); }
      requestAnimationFrame(tick);
    }), { n }
  ).catch(() => new Promise(r => setTimeout(r, Math.min(maxMs, 500))));
}
```
If the page context is destroyed (bench navigates away mid-test), the catch fallback waits 500ms regardless of `maxMs`. This is acceptable for smoke tests but doesn't respect the `maxMs` parameter. Low impact since navigation is controlled.

**Severity**: MEDIUM (correctness risk in edge cases, not in normal operation)

### M2: enzyme-kinetics Fit button — underlying bug not fixed

**File**: `js/benches/biology/biochemistry/enzyme-kinetics/EnzymeKineticsBench.js`

**Issue**: The "Fit" button computes `_fitResult` but never passes it to the view (`kineticsView.draw(model, _data)` doesn't receive `_fitResult`). The fit curve is never drawn on the canvas. The `layout.setReadout('fit-km', ...)` calls are dead code because no ReadoutPanel is registered. This means users get no visual feedback when they press "Fit".

**Severity**: MEDIUM (UX bug documented in inert-controls.json but not fixed)

**Note**: This was pre-existing before phase-12d. Documented in inert-controls.json. Not introduced by this phase.

## LOW findings

### L1: MendelModel seed is not re-randomized between Cross presses in bench

**File**: `js/benches/biology/genetics/mendel/MendelBench.js`

**Issue**: `simulateLitter()` always uses `this.seed = 42`, so pressing "Cross" multiple times always gives the same result. The seed readout shows "42" always. This is intentional for reproducibility but means the "Cross" button appears non-functional to users (same chi², same observed counts each press).

**Severity**: LOW (by design for reproducibility, but could confuse users)

### L2: smoke-controls does not test checkbox controls

**File**: `tools/smoke-controls.mjs`

**Issue**: The enumeration includes `input[type=checkbox]` but the current catalog has no benches with checkboxes. The checkbox testing code path is untested. Future benches with checkboxes will use this untested code path.

**Severity**: LOW (code is correct but has zero coverage)

## Verification

- Tests: 1225 pass, 0 fail ✓
- R17 smoke-controls: 89/89 benches pass ✓
- Per-bench smoke (mendel, hardy-weinberg, hopfield, perceptron): all ok ✓
- Chi² tolerance derivation: 4×SE(χ²) = 4×√(2×df) = 4×√2 ≈ 5.657 for df=1 — correct ✓
- HW reverts to running: confirmed `this.paused = false` default in Bench.js ✓
- Inert-control exceptions: all 4 justified (verified by code inspection) ✓
