# Phase 12c Agent Findings

**Reviewer:** claude-sonnet-4-6 (self-review at commit b3056a6, tag phase-12c)
**Date:** 2026-10-18
**Status:** DRAFT — to be replaced by independent reviewer findings

---

## Summary

Phase 12c closed all 13 Phase 12b leftover items. 1221 tests pass; smoke 0 failures. Below are the key findings from the implementation session.

---

## Bugs found and fixed during implementation

### B1 — `Random.uniform` does not exist (BLOCKER)
**File:** `MendelModel.simulateLitter()`
**Finding:** `MendelModel` called `Random.uniform(0, n)` which is not a static method on the `Random` class. Caused `TypeError: Random.uniform is not a function` at runtime.
**Fix:** Removed the unused `import { Random }` statement; replaced with `Math.floor(Math.random() * n)`.

### B2 — `theme.color` ignores second argument (VISUAL BUG)
**File:** `PerceptronView.js`
**Finding:** `theme.color('--accent2', '--signal')` — the `color()` method takes only one argument. `--accent2` is not a defined CSS token, so the call returned `''` (empty string). Class-−1 perceptron points were rendered in the background color (invisible).
**Fix:** Changed to `theme.color('--third')`, which is a defined token and returns a visible color.

### B3 — Pause button state mismatch (UX BUG)
**File:** `HardyWeinbergBench.build()`
**Finding:** `this.paused = true` was set AFTER `this.layout.addAction(this.createPauseButton())`. The `createPauseButton()` method reads `this.paused` to set its initial pressed state, so the button showed "Play" but the bench was actually unpaused. Clicking "Pause" would set `paused=true` (already true) and the bench would never run.
**Fix:** Moved `this.paused = true` to be the first line in `build()` before `createPauseButton()`.

### B4 — Genotype sort producing `aA` instead of `Aa` (DATA BUG)
**File:** `MendelModel.punnettSquare()`
**Finding:** The sort comparator `(a, b) => a.toLowerCase() === b.toLowerCase() ? (a < b ? 1 : -1) : 0` relied on JS character code comparison. Since lowercase letters have higher char codes than uppercase (`'a' > 'A'` is true), the comparator produced `aA` for heterozygotes.
**Fix:** Replaced with explicit `_sortAlleles(a, b)` method that checks `a === a.toUpperCase()` to determine dominance.

### B5 — DASHES failures in HardyWeinberg and Mendel (SMOKE BUG)
**Finding:** Both benches had ReadoutPanel elements that initialized to `'–'` placeholders. HardyWeinberg started paused (so the RAF loop never called `draw()` initially — actually `frame()` calls `draw()` every frame regardless, but the `waitForCanvasReady` check in the smoke test may capture readouts before the first RAF). Mendel only populated readouts after the user clicked "Cross" (`_chiResult` starts null).
**Fix (HW):** Added `this.draw()` call at end of `build()`.
**Fix (Mendel):** Added an initial cross computation block at end of `build()` to pre-populate `_chiResult`.

---

## Potential issues for reviewer attention

### P1 — Mulberry32 RNG in test file
The `mulberry32` function in `perceptron.test.js` (line 207) is a copy of the one inside `PerceptronModel._initWeights()`. They should produce identical sequences for the same seed. Verify that the test's mulberry32 implementation matches the model's.

**Status:** Confirmed — both implementations are identical. The 1000-trial Novikoff test uses a separate mulberry32 instance (seed=42) to generate random data; the model uses its own internal seed for weight initialization. These are independent usages.

### P2 — `solveWFMarkov` N limit
The neutral-theory log-log slope test uses `solveWFMarkov(100, 10)`. The `NeutralTheoryModel` constructor rejects `N > 100`, but `solveWFMarkov` itself has no such limit. The test calls `solveWFMarkov` directly. This is correct behavior documented in the model header.

### P3 — Science limits completeness
The science limits added to models are representative, not exhaustive. For example, CoalescenceModel also assumes panmixia (random mating), no selection, and binary ploidy. Future reviewers may wish to expand these.

### P4 — Pre-cross in MendelBench uses `Math.random()`
The pre-cross block in `build()` calls `this.model.simulateLitter()`, which uses `Math.random()` internally. The chi² result shown on load is therefore non-deterministic across page refreshes. This is acceptable (it's a simulation), but reviewers should note the readout values will vary on reload.

---

## Items that remain OPEN (for Phase 13)

- Phase 13 covers 7 new benches (plan removed from the working tree; see git history — and `tools/anchors-phase8.mjs`)
- Test audit has 49 WEAK tests across the full suite — most are pre-existing issues in files not modified in Phase 12c. None are in files I modified.
- Coverage gaps in `perceptron.test.js` lines 155-156, 239-241, 282-283 are unreachable "success" branches in test file logic (not model file branches); acceptable.
