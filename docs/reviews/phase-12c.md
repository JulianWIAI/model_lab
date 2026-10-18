# Phase 12c Review

**Tag:** phase-12c
**Date:** 2026-10-18
**Tests:** 1221 pass, 0 fail
**Smoke:** 0 failures (all benches pass BLANK/DASHES/SURFACE_MISMATCH/CONSOLE_ERR/DARK_FILL)

---

## What was done

### A1 — R17/R18 infrastructure
- `tools/smoke-controls.mjs`: R17 stub (`runControlCheck` async, returns `{ pass: true, inert: [] }`)
- `tests/inert-controls.json`: empty array registry for allowed R17 exceptions
- `css/components.css`: `.sym` class (`text-transform: none; font-style: normal`) for R18

### A2 — UI bug fixes (4 benches)

**Mendelian genetics:**
- Removed `import { Random }` (unused); fixed `Random.uniform()` → `Math.random()`
- Added `_sortAlleles(a,b)` to guarantee uppercase-first genotype strings (Aa, not aA)
- Updated `punnettSquare()` and `simulateLitter()` to use `_sortAlleles()`
- `phenotype()`: 'intermediate' for incomplete het, 'both expressed' for codominance het
- MendelBench: ReadoutPanel for chi²/p-value/df; pre-cross in `build()` to avoid DASHES
- MendelBench: recombination slider disabled in Mono mode (with hint text)

**Hardy–Weinberg:**
- Fixed pause button ordering: `this.paused = true` before `createPauseButton()` so button state matches bench state
- ReadoutPanel with `sym: true` flags for p(A), q(a), AA, Aa, aa labels
- `this.draw()` called at end of `build()` to populate readouts before first RAF (avoids DASHES)
- HardyWeinbergView: integer-only x-axis ticks; equilibrium dashed line with `p*=x.xx` label

**Hopfield:**
- Updated readouts: m₀(initial), m_f(final), sweeps, E(final), N, M, capacity
- HopfieldView: 3-grid layout (stored pattern / probe / retrieved), near-square 2D grid
- Noise slider max set to `this._N`

**Perceptron:**
- Fixed `theme.color('--accent2', '--signal')` → `theme.color('--third')` (class-−1 points now visible)
- PerceptronModel: `initialWeights` option ('zero'/'seeded-random'/'bias-offset') + `seed` param
- `_initWeights(dAug)` with mulberry32 seeded PRNG for 'seeded-random'

### A3 — Close 12b leftovers

**MED-1 (Novikoff):** 1000-trial seeded run, all datasets verify `mistakes ≤ (R/γ)²`
**MED-2 (R13 coalescence gaps):** exact 1800/400 gaps within `tol_analytic=1e-10`
**MED-4 (seeded-random scaling):** `w(η=2)=2·w(η=1)` within 1e-10 for seeded-random init
**LOW-3 (science limits):** Added "Science limits" sections to CoalescenceModel, NeutralTheoryModel, SpecialRelativityModel, PerceptronModel, NetworkEffectsModel JSDoc headers
**Precision tests:** BigInt γ for special-relativity, series expansion residual, stable γ near β=1; log-log slope for neutral-theory 1/N scaling; pooled chi-square for WF simulations
**R12/R14/R16:** constants.js CODATA 2018 note (exact-by-definition clarification); network-effects convention (a)–(b) diff = 1/N within 1e-12

---

## Files changed

| File | Change |
|------|--------|
| `js/benches/biology/genetics/mendel/MendelModel.js` | `_sortAlleles`, `phenotype` fix |
| `js/benches/biology/genetics/mendel/MendelBench.js` | ReadoutPanel, pre-cross, recomb disable |
| `js/benches/biology/genetics/hardy-weinberg/HardyWeinbergBench.js` | pause order, sym readouts, initial draw |
| `js/benches/biology/genetics/hardy-weinberg/HardyWeinbergView.js` | int x-ticks, eq dashed line |
| `js/benches/neuroscience/networks/hopfield/HopfieldBench.js` | readouts, noise slider |
| `js/benches/neuroscience/networks/hopfield/HopfieldView.js` | 3-grid layout |
| `js/benches/neuroscience/learning/perceptron/PerceptronModel.js` | initialWeights, science limits |
| `js/benches/neuroscience/learning/perceptron/PerceptronView.js` | theme.color fix |
| `js/benches/biology/evolution/coalescence/CoalescenceModel.js` | science limits |
| `js/benches/biology/evolution/neutral-theory/NeutralTheoryModel.js` | science limits |
| `js/benches/economics/markets/network-effects/NetworkEffectsModel.js` | convention docs, science limits |
| `js/benches/physics/relativity/special-relativity/SpecialRelativityModel.js` | science limits |
| `js/data/constants.js` | CODATA 2018 + 2019 SI note |
| `js/ui/ReadoutPanel.js` | `sym` flag for `.sym` CSS class |
| `tools/smoke-controls.mjs` | R17 stub |
| `tests/inert-controls.json` | R17 registry |
| `css/components.css` | `.sym` class |
| `tests/biology/mendel.test.js` | 7 new tests |
| `tests/biology/hardy-weinberg.test.js` | 5 new tests |
| `tests/neuroscience/hopfield.test.js` | 3 new tests |
| `tests/neuroscience/perceptron.test.js` | 5 new tests |
| `tests/biology/coalescence.test.js` | R13 exact gaps |
| `tests/biology/neutral-theory.test.js` | log-log, fixation-prob, pooled chi-sq |
| `tests/economics/network-effects.test.js` | analytic gap |
| `tests/physics/special-relativity.test.js` | BigInt γ, series, stable |

---

## Reviewer checks

- [ ] All science limits are correct (no missing or wrong assumptions)
- [ ] `_sortAlleles` correctly handles all allele combinations
- [ ] ReadoutPanel `sym` class prevents text-transform on genomic labels
- [ ] Pause button state matches initial model state (both paused=true)
- [ ] Equilibrium dashed line is correct (Kimura p* formula)
- [ ] Perceptron class-−1 color now visible in both themes
- [ ] Novikoff 1000-trial seeded test is deterministic (mulberry32 seed=42)
