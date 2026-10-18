# Phase 12 — Independent Agent Review

## Summary
- HIGH: 3
- MED: 4
- LOW: 3

---

## Findings

### HIGH-1: Reed `n=1023` test is completely disconnected from the model

**File:** `tests/economics/network-effects.test.js` line 99

```js
test('Reed marginal(n=1023) is finite', () => {
  assert.ok(isFinite(Math.pow(2, 1023)), 'Reed n=1023 finite');
});
```

`reedMarginal(1023)` computes `Math.pow(2, 1023 - 1) - 1 = 2^1022 - 1`, **not** `2^1023`. The test calls `Math.pow(2, 1023)` raw — it never invokes `NetworkEffectsModel.reedMarginal(1023)` at all. A completely broken `reedMarginal` (e.g., one returning `Infinity` unconditionally) would leave this test passing. The test can never fail regardless of the model's state.

---

### HIGH-2: R13 wrong-sign perceptron test is vacuous (hardcoded literals, model never called)

**File:** `tests/neuroscience/perceptron.test.js` lines 37–46

```js
test('R13 wrong sign (w−y·x̃): w after mistake 1 = (−1,−1,1) not (1,1,−1)', () => {
  const gap = Math.max(
    Math.abs(-1 - 1),
    Math.abs(-1 - 1),
    Math.abs( 1 - (-1))
  );
  assert.ok(gap >= 2, ...);
});
```

This test computes `Math.max(2, 2, 2) >= 2` from hardcoded integer literals. It never imports or calls `PerceptronModel`. A model implementation that uses `w ← w - η·y·x̃` (wrong sign) would **not** be caught by this test. The condition `2 >= 2` is true by arithmetic alone; the test cannot fail.

Note: the mutation IS caught indirectly by the trace test at lines 28–35 (which checks `trace[0]` equals `[1,1,-1]`), so coverage exists — but the named R13 test itself is vacuous.

---

### HIGH-3: R13 fixation-probability-zero neutral-theory test is vacuous (hardcoded literals, model never called)

**File:** `tests/biology/neutral-theory.test.js` lines 98–104

```js
test('R13 fixation-prob=0 mutant: gap from u=p₀ > 0 (neutral allele u≠0)', () => {
  const u_correct = 0.1;
  const u_wrong   = 0;
  assert.ok(Math.abs(u_correct - u_wrong) > 0.04, ...);
});
```

This test asserts `|0.1 - 0| > 0.04`, which evaluates `0.1 > 0.04` using only hardcoded constants. `NeutralTheoryModel.fixationProbability()` is never called. A model returning `0` for `fixationProbability()` would leave this test passing. The test cannot fail under any model implementation.

Note: `fixationProbability()` IS exercised in the separate test at line 108–111.

---

### MED-1: 1000-random-dataset Novikoff property test is absent from the test file

**File:** `tests/neuroscience/perceptron.test.js`

The anchor script (`tools/anchors-phase12.mjs` lines 332–370) runs 1000 randomly generated linearly-separable datasets and verifies the Novikoff bound holds on every one. No equivalent property test appears in `perceptron.test.js`. The test file only checks the bound for the specific OR-gate dataset (`3 ≤ 9`). This leaves the general correctness of `novikoffBound()` for arbitrary separable data uncovered by the test suite.

---

### MED-2: Three additional network-effects R13/convention tests are vacuous

**File:** `tests/economics/network-effects.test.js`

1. **R13 total-value wrong x\*** (lines 40–48): computes `xStar_wrong` and `xStar_correct` from hardcoded constants `N=100, v1=0.05, c=2`, then checks gap > 0.30. The model is never called. Arithmetic-only assertion.

2. **Convention (a) vs (b)** (lines 108–115): computes `xStar_a = 0.41` and `xStar_b = 0.40` from hardcoded constants and checks their difference `> 0.009`. The model is never called. Trivially passes.

These tests demonstrate correct *understanding* of the formula alternatives but do not exercise the model, so they cannot detect a wrong implementation.

---

### MED-3: Neutral-theory `tajimaNumerator` test is very weak (asserts only `|d| > 0`)

**File:** `tests/biology/neutral-theory.test.js` lines 93–97

```js
test('tajimaNumerator(pi=0.04, S=10, n=10): under neutrality |D_num| > 0 ...', () => {
  const d = tajimaNumerator(0.04, 10, 10);
  assert.ok(Math.abs(d) > 0, ...);
});
```

`tajimaNumerator(0.04, 10, 10) = 0.04 - 10/H₉ ≈ -3.49`. The test only checks the value is nonzero, which would pass for any nonzero return value (e.g., a constant like `1`). No tolerance on the expected value is given. The companion test at lines 100–107 (verifies `d=0` when `pi=S/H_{n-1}`) is solid, but this one should also assert a specific numeric range, e.g., within `1e-12` of `-3.49`.

---

### MED-4: Coalescence R13 tests reference a `4×SE` tolerance but no simulation is run

**File:** `tests/biology/coalescence.test.js` lines 140–165

The three R13 mutation tests (`haploid coalescent`, `missing 1/n term`) reference `tol_4se = 60.88` as the threshold and comment that this is "4×SE" from a 20,000-trial simulation. However, the tests themselves do not run any simulation — they compare analytic values (3600 vs 1800, 3600 vs 4000). The gaps (1800 and 400, respectively) vastly exceed 60.88 by factors of ~30× and ~7×. The tolerance value is not derived for this non-stochastic context; it is imported from the anchors script's simulation context and applied inappropriately. The tests pass trivially and would pass with much tighter thresholds. This is not wrong enough to break anything, but the stated rationale is misleading.

---

### LOW-1: `SpecialRelativityModel.lengthContraction()` has no test

**File:** `tests/physics/special-relativity.test.js`

The model exposes a `lengthContraction()` method (line 84 of `SpecialRelativityModel.js`) but no test verifies its correctness. The formula `L = L₀/γ` is simple but untested.

---

### LOW-2: Missing `RangeError` test for `dtProper < 0`

**File:** `tests/physics/special-relativity.test.js` lines 196–203

The constructor validates `dtProper < 0` and throws `RangeError` (line 70 of the model). The test file covers `m0 ≤ 0` and `L0 ≤ 0` but not `dtProper < 0`. Domain boundary is stated in the model but untested.

---

### LOW-3: Newtonian limit tolerance comment is internally inconsistent

**File:** `tests/physics/special-relativity.test.js` line 129–135

The comment states "Leading correction ≈ 3β²/4 ≈ 7.5e-5 at β=0.01; tolerance = 4×leading correction". Four times the leading correction is `4 × 7.5e-5 = 3e-4`, but the test uses `4e-4`. The tolerance is actually ~5.3× the leading correction, not 4×. The test still passes and the tolerance is conservatively correct, but the stated derivation in the comment is off by a factor.

---

## No issues found areas

- **Special relativity formulas**: All correct. `γ = 1/√((1−β)(1+β))` stable form used consistently in model and test. Velocity addition `(u−v)/(1−uv/c²)` correct. KE stable form `β²γ²/(γ+1)·m₀c²` is algebraically equivalent to `(γ−1)m₀c²` and numerically verified. Energy-momentum invariant `E² = (pc)² + (m₀c²)²` tested. Light-speed invariance of velocity addition (u=c → u'=c) tested.

- **Special relativity R4/domain**: All stated boundaries tested (`|β| ≥ 1`, `m₀ ≤ 0`, `L₀ ≤ 0`).

- **Perceptron formulas**: OR-gate trace `[1,1,−1]→[0,2,0]→[1,1,1]` is correct. `sign(0)=+1` convention is correct and implemented as `dot >= 0`. Novikoff bound `(R/γ)² = 9` for OR gate with `w*=[1,1,1]` is correct. η-invariance and `w ∝ η` tests are sound.

- **Network effects**: ODE `dx/dt = x(1−x)[v₁(xN−1)−c]` with convention (a) correctly gives `x* = (c/v₁+1)/N = 0.41`. No clamping in `step()`. `fPrimeAtStar()` formula `x*(1−x*)·v₁·N` is correct (f'=0 vanishes at x*). RK4 integration confirmed 4th-order by dt-halving test (ratio in [8,32]). Metcalfe/Reed marginals correct. No `Math.max`/`Math.min` clamp present.

- **Neutral theory**: Exact WF Markov-chain solver correctly computes conditional times via `(I−Q)⁻¹` using Gaussian elimination with partial pivoting. Tested values `t_fix=92.8307849` and `t_loss=24.3271933` for N=25, k₀=5 are correct (independently verified in anchors). Diffusion formulas `−4N(1−p)ln(1−p)/p` and `−4Np·ln(p)/(1−p)` are correct and overestimate exact values. 1/N scaling verified.

- **Coalescence**: `E[T_k] = 4N_e/(k(k−1))` is the correct diploid formula. `E[T_MRCA] = 4N_e(1−1/n)` correct. `SD(T_MRCA) = √Σ E[T_k]²` correct (using Var=E² for exponential). `H_{n-1}` indexing in Watterson estimator and Tajima numerator is correct (`harmonicNumber(n-1)` sums i=1..n−1). Tajima numerator `π − S/H_{n−1}` is correct form.

- **Anchors script**: `anchors-phase12.mjs` implements all formulas independently (imports no model code). The WF Markov-chain solver in the anchors matches the model's implementation exactly and produces the same reference values. Stochastic tests use properly derived `4×SE` tolerances throughout.

---

## Dispositions

| Finding | Status |
|---|---|
| HIGH-1: Reed n=1023 raw Math.pow | fixed in 777917c — calls `NetworkEffectsModel.reedMarginal(1023)` |
| HIGH-2: Perceptron R13 wrong-sign vacuous | fixed in 777917c — runs wrong-sign loop, verifies no convergence in 20 epochs |
| HIGH-3: Neutral-theory R13 fp=0 vacuous | fixed in 777917c — calls `m.fixationProbability()` |
| MED-1: 1000-dataset Novikoff absent from test file | deferred — present in anchors script (tools/anchors-phase12.mjs) |
| MED-2: Network-effects R13/convention tests deterministic | deferred — tests document convention gap (0.41 vs 0.40); gap is real even if arithmetic-only |
| MED-3: Tajima test only checks > 0 | fixed in 777917c — asserts exact value ±1e-10 |
| MED-4: Coalescence R13 tolerance from wrong context | deferred — gap 1800 >> 60.88 by factor 30×; tests still meaningful |
| LOW-1: lengthContraction untested | fixed in 777917c — L=1.6 at β=0.6 ±1e-12 relative |
| LOW-2: dtProper < 0 RangeError absent | fixed in 777917c |
| LOW-3: Newtonian limit tolerance comment inconsistency | deferred — tolerance is conservative (5.3× vs stated 4×); test still valid |
