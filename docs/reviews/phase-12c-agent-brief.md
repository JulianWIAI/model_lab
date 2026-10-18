# Phase 12c Agent Brief

**Role:** You are reviewing Phase 12c of model-lab. This phase closed all 13 leftover items from the Phase 12b review (7 MED, 6 LOW). Your job is to verify each fix is correct and no regressions were introduced.

## What to review

### 1. UI bug fixes (highest risk)

**MendelModel._sortAlleles(a, b)**
- Must return `[uppercase, lowercase]` when letters are same (Aa not aA)
- Edge: both uppercase (AA) → returns as-is; both lowercase (aa) → returns as-is
- Used in `punnettSquare()`, dihybrid section, and `simulateLitter()`
- Look for: any case where `_sortAlleles('a', 'A')` doesn't return `['A', 'a']`

**HardyWeinbergBench.build() ordering**
- `this.paused = true` MUST appear before `this.layout.addAction(this.createPauseButton())`
- `createPauseButton()` reads `this.paused` to set initial button state
- Look for: wrong ordering that would leave button showing "Pause" when bench is actually running

**PerceptronView theme.color**
- Was: `theme.color('--accent2', '--signal')` — `--accent2` doesn't exist, returns `''`
- Now: `theme.color('--third')` — defined token, returns a visible color
- Look for: `--accent2` anywhere in PerceptronView.js (should be gone)

**Hardy-Weinberg DASHES fix**
- `this.draw()` called at end of `build()` so readouts show values before first RAF
- Look for: readouts that might still show `'–'` (smoke test would catch this)

**Mendel DASHES fix**
- Pre-cross performed in `build()` block so `_chiResult` is not null at first draw
- The hint "press Cross" is hidden after the pre-cross
- Look for: any path where `_chiResult` could still be null at first draw

### 2. Science limits (accuracy check)

Verify each science limits block is scientifically correct:

**CoalescenceModel:**
1. No recombination — correct for Kingman coalescent (single locus)
2. Infinite-sites — correct for Watterson/Tajima formulas
3. Constant Ne — correct (no demographic model)
4. Diploid, non-overlapping — correct

**NeutralTheoryModel:**
1. Constant population size — Wright-Fisher assumes this
2. No selection — neutral model definition
3. No mutation — pure drift model
4. Discrete non-overlapping generations — WF model
5. Diploid organism — 2N gene copies

**SpecialRelativityModel:**
1. Flat spacetime — correct, SR doesn't handle gravity
2. Point particles — correct, no spin/structure effects
3. Inertial frames — correct, no acceleration (GR)
4. Classical fields — correct, no quantum effects

**PerceptronModel:**
1. Linear separability required — correct (Novikoff theorem condition)
2. Single-layer — correct by definition
3. Online update only — correct (no batch)
4. Binary labels ±1 — correct

### 3. Test precision (R2 compliance)

**Coalescence R13 gaps:**
- R13 haploid test: gap = 1800 exactly, tolerance = 1e-10 (deterministic arithmetic, no rounding)
- R13 missing-1/n test: gap = 400 exactly, tolerance = 1e-10

**Perceptron Novikoff 1000-trial:**
- Seeded with mulberry32(42); must be deterministic across runs
- `w(η=2)=2·w(η=1)` — tests scale-invariance of seeded-random init under η

**Special-relativity BigInt test:**
- β = 4997/5000 → exact rational; BigInt computation gives precise γ reference
- Test compares `lorentzFactor(4997/5000)` to BigInt-derived float

**Neutral-theory log-log slope:**
- Uses N=25,50,100 and solveWFMarkov (exact Markov chain, not diffusion)
- Slope should be −1.0 for 1/N scaling; test allows [−1.2, −0.8]

### 4. CONSTANTS.js note (A3-10)

The note says "h, e, k_B, N_A became exact in 2019 SI redefinition". Verify:
- These were already exact in the CODATA 2018 recommended values (which informed the redefinition)
- `uncertainty: 0` is correct for all four

## Files to read

1. `js/benches/biology/genetics/mendel/MendelModel.js` — `_sortAlleles`, `punnettSquare`
2. `js/benches/biology/genetics/hardy-weinberg/HardyWeinbergBench.js` — build() ordering, draw() call
3. `js/benches/neuroscience/learning/perceptron/PerceptronView.js` — theme.color call
4. `js/benches/biology/evolution/coalescence/CoalescenceModel.js` — science limits
5. `tests/biology/coalescence.test.js` — R13 exact gap tests
6. `tests/neuroscience/perceptron.test.js` — Novikoff 1000-trial, w(η=2)=2·w(η=1)
7. `tests/physics/special-relativity.test.js` — BigInt γ test
8. `js/data/constants.js` — CODATA note
