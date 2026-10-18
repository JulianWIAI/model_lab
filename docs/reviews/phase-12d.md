# Phase 12d Review

Date: 2026-10-18
Tag: phase-12d

## Summary

Phase 12d closes 4 action items: R17 smoke-controls implementation (A1), 4 bug fixes (A2), R11 independent review (A3), and R14/R12/R16/R9 quality checks (A4).

## A1: R17 smoke-controls full implementation

`tools/smoke-controls.mjs` now:
- Navigates each bench via Playwright headless Chromium
- Enumerates: `input[type=range]`, `input[type=checkbox]`, `select`, buttons
- For ButtonGroup buttons: uses aria-pressed detection to verify click effects without relying on canvas timing
- For single-action buttons: compares readout text and canvas hash before/after click
- Writes `docs/reviews/r17-controls.md` and `tools/out/r17-controls.json`
- Exits 1 on unexplained inert controls

**Result**: 89/89 benches pass. 4 inert controls explained in `tests/inert-controls.json`.

## A2: Bug fixes

**A2-1**: MendelModel.simulateLitter now uses seeded `Random(seed=42)` instead of `Math.random()`. Same seed → same litter every call (reproducible). MendelBench shows seed in readouts.

**A2-2**: HardyWeinbergBench reverted to start running (removed `this.paused = true` from phase-12c).

**A2-3/A2-4**: Hopfield energy non-increasing + overlap tests and Perceptron marker count + aspect-ratio tests were already present from previous sessions. Verified passing.

## A3: R11 independent review

See `docs/reviews/phase-12d-agent-findings.md`. No HIGH findings. Two MEDIUM: (M1) `waitRafs` edge-case in smoke tool; (M2) enzyme-kinetics Fit button pre-existing UX gap.

## A4: Quality checks

- R14 coverage: 97.63% line coverage overall ✓
- R12 test audit: 1225 tests (676 PRESENT, 49 WEAK, 354 MISSING — same distribution as phase-12c)
- R9 full smoke: 89 benches × 4 viewports, 0 flags ✓
- R17 controls: 89/89 PASS ✓

## Metrics

| Metric | Value |
|--------|-------|
| Tests | 1225 pass, 0 fail |
| R9 smoke flags | 0 / 356 viewports |
| R17 control checks | 89/89 benches pass |
| Line coverage | 97.63% |
