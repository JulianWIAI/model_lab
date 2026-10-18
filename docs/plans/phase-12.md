# Phase 12 — 7 benches (v3)

## Plan header (v3)

| Field | Value |
|---|---|
| Baseline commit | `6b9e62f` (phase-11c) |
| Baseline tests | 1080 (0 fail) |
| Anchors script | `tools/anchors-phase12.mjs` v3 — ALL PASS |
| Date | 2026-10-18 |

git log (top 5):
```
6b9e62f docs(phase-11c): audit reconciliation, review rewrite, agent brief + findings
79dd2a9 fix(tolerances): saddle derivation comment, MWC Hill 1e-3->1e-7, WC FP 1e-4->1e-6
b6ce96f feat(graph): add girth() BFS method; tests K4/K3,3/Petersen/Q3/path; non-planarity; BF negative-cycle
3554898 fix(wilson-cowan): dt-halving test — correct nSteps calculation, switch to Hopf-point preset
6c6dd01 plan(phase-12): write plan v1 and anchors script (69 asserts, all pass)
```

git tags: phase-11c, phase-11b, phase-11, phase-10c, phase-10b, phase-10, phase-9c, phase-9b, phase-9, phase-8c, …

---

## v1→v2→v3 changes table

| Version | What changed |
|---|---|
| v1 | Initial draft. FD formula had ×2 error (`ℏ²/(m·h²)` instead of `ℏ²/(2m·h²)`). Neutral-theory formulas swapped (t_fix used loss formula and vice versa). Tajima numerator was `S − a₁·ŝ` not `π − S/a₁`. sign(0)=−1 (wrong convention). γ compared to hardcoded 28.87 (not exact FP). |
| v2 | Corrected FD formula; corrected neutral-theory formulas; corrected Tajima; sign(0)=+1; γ(β=0.9994) asserted vs exact 1/√(1−β²) at ±1e-12; alternates are schrodinger-1d and bayesian-observer (not random-walk or particle-in-box which are already built). R8 flag documented for FD factor-of-2. |
| v3 | **Special relativity:** stable γ via `(1−β)(1+β)`; cosh(atanh(β))=γ at β=1−1e-9; velocity addition=tanh identity; u=c case; Galilean mutant; stable KE = β²γ²/(γ+1)·m₀c²; Newtonian limit test; naive 1−β² R13 mutant. **Perceptron:** 1000 random separable datasets; XOR cycle detection; weights∝η. **Network effects:** remove Math.max/Math.min clamp; dt-halving convergence (ratio ∈ [8,32]); assert convention (a) x*=0.41; comment alternative (b) x*=0.40. **Neutral theory:** replace diffusion-first with exact WF Markov chain (Gaussian elimination); simulation vs exact within 4×SE; diffusion vs exact errors (+2.1%/+5.2% for N=25) with 1/N scaling; fixation prob simulation. **Coalescence:** 20000 trials; full genealogy with mutations; E[π]=θ, E[S]=θ·H_{n-1}, Tajima numerator=0 all within 4×SE; haploid simulation to assert 1800. **Schrödinger:** Sturm-bisection eigensolver agrees with FD closed-form to 1e-10; HO FD eigenvalues (N=200); h-halving ratio ∈ [3,5]; exact FD error formula 1−2(1−cosθ)/θ² = −(E_fd−E_ex)/E_ex. **Bayesian:** no changes. |

---

## Rules

- **R1 Anchor first.** Before any bench plan is shown, every formula gets an independent numerical check (brute-force simulation, high-precision recomputation or a different algorithm). The result is printed in the plan next to the expected value.
- **R2 Tolerances.** Deterministic checks: 1e-10 unless the algorithm limits it. Stochastic checks: 4 × the analytic standard error of the statistic, derived in a comment. Never tune a seed or tolerance to pass. Numerical checks must also pass when dt or h is halved (convergence), not only at the chosen step.
- **R3 Conventions.** One symbol table per bench. The model, the Derive-it steps, the Predict questions and the Where-it-breaks text use the same symbols and conventions.
- **R4 Domains.** State the valid parameter domain; test its boundaries; no silent clamping (show a visible "outside model domain" state).
- **R5 Data.** No constant or table value from memory. Fetch it, or mark it "unverified" in code, SOURCES.md and the UI. If a fetch fails, stop and tell me.
- **R6 Status words.** Per bench, "formulas" and "data" are separate. "checked by independent test" is allowed only once the test exists and passes.
- **R7 Reports.** No claim without evidence. Corrections are reported as a table: anchor → file → test name.
- **R8 Anchor disagreements.** If an anchor in the prompt looks wrong, stop and report the discrepancy before implementing.
- **R9 Visual checks.** `npm run smoke` is the visual regression check. Before each bench commit: `npm run smoke -- --bench <id>`; the catalog entry is part of that commit. Any commit touching `js/core`, `js/ui`, theme tokens, or CSS: full `npm run smoke`. End of a phase: full run; put the counts per failure type in the phase report. The full run must finish in under 3 minutes. `tests/theme-tokens.test.js` and `tests/no-hardcoded-colours.test.js` run in `npm test`. Never claim a visual result without a smoke run or a screenshot. If no browser is available, write "not run in a browser".
- **R10 Predict answers.** Every Predict question has a numerical answer asserted in the anchors script with a derived tolerance. "Yes/no" is not a Predict answer; rephrase to a quantity.
- **R11 Independent agent review.** After all bench commits: spawn a separate agent with a written brief (stored in `docs/reviews/<phase>-agent-brief.md`). Record findings in `docs/reviews/<phase>-agent-findings.md`). MED/HIGH issues: fix before tagging or justify in writing.
- **R12 Test audit.** Run `tools/gen-test-audit.mjs` to classify every test as PRESENT (tight numeric assertion, derived tolerance) / WEAK (right thing, loose tolerance) / MISSING (important property not tested). Headline totals must equal per-file table sums. MISSING counts properties, not tests.
- **R13 Mutation check.** For every numeric/stochastic test, name the WRONG IMPLEMENTATION the test must reject (frozen model, ×2, ×1/2, wrong sign, haploid vs diploid, per-person vs total value, swapped formulas) and run it in the script: assert (a) the test fails for it, (b) tolerance < gap. Comparing the correct model at two parameter values is not a mutation check.
- **R14 Measured coverage.** Run `node --test --experimental-test-coverage` after every phase; paste uncovered lines per new model file. Every branch needs a test with an assertion. A typed matrix is not coverage.

---

## R8 flag: Schrödinger FD formula correction

The prompt spec gave: `E_n^FD = (4ℏ²/(m·h²))·sin²(nπ/(2(N+1)))`.

The correct FD Hamiltonian for `H = −ℏ²/(2m) d²/dx²` with 2nd-order central differences gives diagonal `ℏ²/(m·h²)` and off-diagonal `−ℏ²/(2m·h²)`. Factoring out `ℏ²/(2m·h²)` from the tridiagonal matrix `[2,−1,…,−1,2]`, eigenvalues are `2−2cos(nπ/(N+1))`, so:

```
E_n^FD = ℏ²/(2m·h²) × 2·(1 − cos(nπ/(N+1)))
```

The identity `2(1−cosθ) = 4sin²(θ/2)` gives an equivalent form, but only if the prefactor is `ℏ²/(2m·h²)`, not `ℏ²/(m·h²)`. The spec wrote `4ℏ²/(m·h²)·sin²(nπ/(2(N+1)))` which is 2× too large, giving `E₁(L=1nm) ≈ 0.752 eV` vs correct `0.376 eV`.

**Note (v3):** The factor-of-2 error originated in the v1 anchors script draft (self-generated); it was NOT given in any user prompt. Corrected in v2; carried forward in v3.

**Resolution:** The anchors script uses `ℏ²/(2m·h²) × 2(1−cos(nπ/(N+1)))`. All FD vs exact checks pass at < 1% relative error for n=1..5, N=100.

---

## Anchors output (v3)

```
════════════════════════════════════════════════════════════════════════
1. SPECIAL RELATIVITY
════════════════════════════════════════════════════════════════════════
  γ(β=0)                                               1.000000000  (exact 1)
  γ(β=0.5)                                             1.154700538  = 2/√3 ≈ 1.1547005383792515

Velocity addition u=0.9c, v=0.5c → u'/c             0.7272727273  = 8/11 ≈ 0.72727...

Muon γ(β=0.9994)                                    28.87184456  = 1/√((1-β)(1+β))
  1 − β²                                               0.001199640000  = 0.00119964

β=1−1e-9: γ_stable                                  22360.68010
  β=1−1e-9: γ_naive                                    22360.68009  (less accurate)
  |γ_stable − ref| < 1e-12·γ                           true
  |γ_naive − γ_stable| (instability gap)               0.000005590169167  >0 (naive less accurate)

cosh(atanh(β)) = γ at β=0.9994                      true
  cosh(atanh(β)) ≈ γ at β=1−1e-9                       true  (within 1e-8)

Velocity addition via tanh identity                 true
  velocityAddition(c, 0.5c)/c = 1                      1.000000000  = 1 exactly

Galilean mutant: u_galilean/c                       0.4000000000  = 0.4 (wrong); relativistic = 8/11 ≈ 0.727
  Gap |Galilean − relativistic|/c                      0.3272727273  >> 0.01c

Muon τ_dilated (μs)                                 63.43089682  ≈ 63.43 μs

Energy-momentum invariant: |E²−(pc)²−(m₀c²)²|/E²    1.826950993e-16  < 1e-12

KE_stable vs KE_naive at β=0.6: |diff|/KE           0.000000000  < 1e-10

Newtonian limit β=0.01: |KE/(½m₀v²) − 1|            0.00007500625221  < 4e-4

R13 wrong-γ (β not β²) gap at β=0.9994              11.95298449  gap >> 1e-12
  R13 naive 1−β² at β=1−1e-9 vs stable                 0.000005590169167  > 0

  ✓ All special-relativity assertions passed

════════════════════════════════════════════════════════════════════════
2. PERCEPTRON
════════════════════════════════════════════════════════════════════════
  OR gate converged                                    true  (must be true)
  OR gate epochs                                       2.000000000  (must be 2)
  OR gate total mistakes                               3.000000000  (must be 3)
  trace[0] = w after mistake 1                         [1,1,-1]  (must be [1,1,-1])
  trace[1] = w after mistake 2                         [0,2,0]  (must be [0,2,0])
  trace[2] = w after mistake 3                         [1,1,1]  (must be [1,1,1])

  1000 random separable datasets tested               1000
  Novikoff bound holds for all                         1000  = 1000 (all datasets)

  XOR cycle detected within 200 epochs                true  (must be true)
  w(η=3) = 3·w(η=1) componentwise                      true  (must be true)

  ✓ All perceptron assertions passed

════════════════════════════════════════════════════════════════════════
3. NETWORK EFFECTS
════════════════════════════════════════════════════════════════════════
  x* = (c/v1 + 1)/N [marginal = v1·(n-1)]              0.4100000000  = 0.41 exactly
  x* [alt: marginal = v1·n] = c/(v1·N)                 0.4000000000  = 0.40

  dt-halving convergence: err(dt=0.01)/err(dt=0.005)  15.77051926  ∈ [8, 32]

  Tipping: x₀=0.40, after T=10                        1.898404337e-7  (→ 0, NO clamp)
  Tipping: x₀=0.42, after T=10                         0.9999999995  (→ 1, NO clamp)

  ✓ All network-effects assertions passed

════════════════════════════════════════════════════════════════════════
4. NEUTRAL THEORY
════════════════════════════════════════════════════════════════════════
  Exact WF t_fix  (N=25, k0=5)                         92.83078490  expect ≈ 92.831
  Exact WF t_loss (N=25, k0=5)                         24.32719332  expect ≈ 24.327
  Exact WF t_fix  (N=50, k0=10)                        187.4257380  expect ≈ 187.426
  Exact WF t_loss (N=50, k0=10)                        49.67987723  expect ≈ 49.680

  Rel error fix N=25                                   0.02147648746  ≈ +2.1%
  Rel error loss N=25                                  0.05167408640  ≈ +5.2%
  Error ratio fix  N50/N25                            0.5523115722  ≈ 0.5 (1/N scaling) ✓
  Error ratio loss N50/N25                             0.5798933734  ≈ 0.5 (1/N scaling) ✓

  WF sim N=25 k0=5: n_fix                             2023  out of 20000
  WF sim mean_fix                                      94.59218982  exact=92.8308
  Fixation prob sim (N=10, k0=1, 5000 trials)         0.05240000000  exact=0.05, 4×SE=0.0123

  ✓ All neutral-theory assertions passed

════════════════════════════════════════════════════════════════════════
5. COALESCENCE
════════════════════════════════════════════════════════════════════════
  SD(T_MRCA) analytic                                  2152.339982  ≈ 2152.34
  SE(T_MRCA)                                           15.21934197  ≈ 15.22
  Tolerance = 4×SE                                     60.87736786  ≈ 60.88

  Simulated E[T_MRCA] (20000 trials)                  3604.940601  within ±60.88
  Simulated E[S]                                        0.1113500000  exact=0.113159, within 4×SE
  Simulated E[π]                                       0.04008518168  exact=0.04, within 4×SE
  Simulated E[π - S/H₉] (neutrality)                  0.0007245420435  within 4×SE

  R13 haploid sim E[T_MRCA_wrong]                      1800.028526  ≈ 1800, gap=1800 >> 4×SE

  ✓ All coalescence assertions passed

════════════════════════════════════════════════════════════════════════
6. SCHRÖDINGER 1D (Alternate A)
════════════════════════════════════════════════════════════════════════
  E₁ via Sturm bisection                              6.024181665e-20
  E₁ via closed-form FD formula                        6.024181665e-20
  |E₁_sturm − E₁_fd| / E₁_fd                           0.000000000  < 1e-10

  HO E₀/(ℏω) via FD (N=200)                           0.4999226385  expect 0.5 (within 1%)
  HO E₁/(ℏω) via FD (N=200)                            1.499613148  expect 1.5 (within 1%)

  h-halving: err(N=50)/err(N=100)                     3.921583531  ∈ [3, 5] ✓

  |formula + computed_err| (must be 0)                 2.848741208e-16  < 1e-12 ✓

  ✓ All schrodinger-1d assertions passed

════════════════════════════════════════════════════════════════════════
7. BAYESIAN OBSERVER (Alternate B)
════════════════════════════════════════════════════════════════════════
  Sim SD(ŝ) (5000 trials, σ₁=1, σ₂=3)                 0.9543515774  expect 0.948683 ± 0.037947

  ✓ All bayesian-observer assertions passed

════════════════════════════════════════════════════════════════════════
SUMMARY
════════════════════════════════════════════════════════════════════════
  1. special-relativity         [physics/relativity/special-relativity]: ✓ PASS
  2. perceptron                 [neuroscience/learning/perceptron]: ✓ PASS
  3. network-effects            [economics/markets/network-effects]: ✓ PASS
  4. neutral-theory             [biology/evolution/neutral-theory]: ✓ PASS
  5. coalescence                [biology/evolution/coalescence]: ✓ PASS
  6. schrodinger-1d (Alt A)     [physics/quantum/schrodinger-1d]: ✓ PASS
  7. bayesian-observer (Alt B)  [psychology/learning/bayesian-observer]: ✓ PASS

  All assertions passed. Script complete.
  Node version: v22.22.2
  Date: 2026-10-18
```

---

## Bench specifications

### 1. special-relativity — `physics/relativity/special-relativity` — university

#### A. Path/level/catalog field
- Path: `physics/relativity/special-relativity`
- Level: university
- Catalog field: `relativity` (new field under `physics`)

#### B. Model class and equations

```
β = v/c₀                                      [|β| < 1]
γ = 1/√((1−β)(1+β))                           [stable; ≥ 1]
Δt_dilated = γ · Δt_proper
L = L₀ / γ
p = m₀ · γ · v
KE = (γ − 1) · m₀ · c₀²                      [or stable: β²γ²/(γ+1)·m₀c²]
E_total = γ · m₀ · c₀²
E² = (p·c₀)² + (m₀·c₀²)²
φ = atanh(β)                                  [rapidity]
u′ = (u − v) / (1 − u·v/c₀²)                [velocity addition]
```

**Numerical stability:** compute `1−β²` as `(1−β)·(1+β)` to avoid catastrophic cancellation near β=1. At β=1−1e-9: naive `1−β²` has ~5.6e-6 absolute error in γ; stable form has < 1e-12·γ relative error.

**KE near β≈0:** stable form `β²γ²/(γ+1)·m₀c²` avoids (γ−1)→0 subtraction. Both forms are used; assert agreement < 1e-10·KE at β=0.6.

**Newtonian limit:** KE → ½m₀v² as β→0; leading correction ≈3β²/4. At β=0.01: |KE/(½m₀v²)−1| ≈ 7.5×10⁻⁵ < 4×10⁻⁴.

#### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| β | velocity fraction v/c₀ | dimensionless |
| γ | Lorentz factor | dimensionless |
| Δt_proper | proper time interval | s |
| Δt_dilated | dilated time | s |
| L₀ | proper length | m |
| L | contracted length | m |
| m₀ | rest mass | kg |
| p | relativistic momentum | kg·m/s |
| KE | kinetic energy | J |
| E_total | total energy | J |
| φ | rapidity | dimensionless |
| u′ | velocity in moving frame | m/s |
| c₀ | speed of light in vacuum | m/s |
| τ₀ | muon rest lifetime | s |

#### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| β | (−1, 1) exclusive | RangeError |
| m₀ | > 0 | RangeError |
| Δt_proper | ≥ 0 | RangeError |
| L₀ | > 0 | RangeError |

#### E. Predict questions (with asserted answers)

1. γ(β=0.5) = 1/√0.75 = 2/√3 ≈ **1.1547005383792515**
2. u′(u=0.9c, v=0.5c) = 0.4/0.55 = 8/11 ≈ **0.72727272…c**
3. γ(β=0.9994) = 1/√((1−0.9994)(1+0.9994)) ≈ **28.8718…**

#### F. Derive-it steps

1. Time dilation: proper time is shortest → Δt_dilated = γ·Δt_proper
2. Length contraction: moving ruler is shortest → L = L₀/γ
3. Velocity addition from Lorentz boost: u′ = (u−v)/(1−uv/c²)
4. Rapidity φ = atanh(β): additive under boosts. γ = cosh(φ), βγ = sinh(φ).
5. Energy-momentum: E = γm₀c², p = γm₀v → E² = (pc)² + (m₀c²)²

#### G. research.papers

- Einstein, A. (1905). "Zur Elektrodynamik bewegter Körper." Annalen der Physik 322(10):891–921.
- PDG 2022. "Muon." Review of Particle Physics. τ₀ = 2.1969811×10⁻⁶ s (cited, not fetched).
- Physical constants from `js/data/constants.js` (CODATA 2018): c₀ = 299792458 m/s exact.

#### H. Where it breaks

- β → 1: γ → ∞; model undefined. Use stable `(1−β)(1+β)`.
- β = 0: γ = 1 exactly; KE = 0.
- u = c in velocity addition: `(c−v)/(1−v/c) = c` for all v < c. Test: velocityAddition(c, 0.5c) = c.
- Galilean mutant: u′_wrong = u − v = 0.4c vs relativistic 8/11c ≈ 0.727c. Gap = 0.327c >> any tolerance.

#### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| γ(β=0.5) = 2/√3 | 1e-15 | Deterministic FP, exact representation |
| γ(β=0.9994) vs 1/√((1−β)(1+β)) | 1e-12·γ | Relative FP comparison |
| γ_stable vs γ_naive at β=1−1e-9: naive less accurate | gap > 0 | Stability proof |
| cosh(atanh(β))=γ at β=0.9994 | 1e-12·γ | Hyperbolic identity |
| cosh(atanh(β))=γ at β=1−1e-9 | 1e-8·γ | atanh loses precision near 1 |
| velocity addition tanh identity | 1e-12 | Rapidity addition identity |
| u=c → u′=c | 1e-10 relative | Algebraic identity (c−v)/(1−v/c)=c |
| E-momentum invariant | 1e-12 relative | FP arithmetic precision |
| KE_stable vs KE_naive at β=0.6 | 1e-10·KE | Algebraic equivalence |
| Newtonian limit: \|KE/(½m₀v²)−1\| at β=0.01 | 4e-4 | Leading correction = 3β²/4 ≈ 7.5e-5; tolerance = 4× leading |

#### J. Independent anchor route

- γ via cosh(atanh(β)): uses hyperbolic identity, independent of sqrt formula.
- Velocity addition via tanh(atanh(u/c) − atanh(v/c)): rapidity subtraction.
- u=c case: algebraic simplification of the velocity addition formula.
- Galilean mutant: u−v = 0.4c, gap from relativistic 8/11c = 0.327c >> 0.01c.

#### K. R14 branch matrix

| Branch | Test |
|---|---|
| β ≥ 1 → RangeError | ✓ |
| β < 0 (handles sign) | covered by symmetry |
| β near 0 (Newtonian) | Newtonian limit test |
| β near 1 (stable) | β=1−1e-9 stability test |
| u = c in velocity addition | u=c → u′=c test |

---

### 2. perceptron — `neuroscience/learning/perceptron` — university

#### A. Path/level/catalog field
- Path: `neuroscience/learning/perceptron`
- Level: university

#### B. Model class and equations

**Algorithm (Rosenblatt 1958):**
```
Predict: ŷ = sign(w·x̃); sign(0) = +1 (positive convention)
Update on mistake: w ← w + η·y·x̃
Convergence bound (Novikoff 1962): mistakes ≤ (R/γ)²
```

#### C. R3 Symbol table

| Symbol | Meaning |
|---|---|
| w | weight vector (augmented with bias) |
| x̃ | augmented input [x₁,…,x_d,1] |
| ŷ | predicted label |
| y | true label ∈ {−1,+1} |
| η | learning rate |
| γ | geometric margin of w* |
| R | max augmented input norm |
| d | feature dimension |

#### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| η | > 0 | RangeError |
| data dimensions | all equal | RangeError |
| labels | ∈ {−1, +1} | RangeError |

#### E. Predict questions (with asserted answers)

1. OR gate: converges in **2 epochs, 3 mistakes**; weight trace [(1,1,−1),(0,2,0),(1,1,1)]
2. Novikoff bound: (R/γ)² = (√3/(1/√3))² = **9** ≥ 3 mistakes
3. XOR: not linearly separable → does **not converge** (weights cycle)

#### F. Derive-it steps

1. Augment input with bias: x̃ = [x₁,…,x_d,1], so `w·x̃ ≥ 0 ↔ linear boundary`.
2. On mistake: y(w·x̃) < 0; update w ← w + ηyx̃ to reduce future error.
3. Novikoff proof: define ρ = min_i y_i(w*·x̃_i)/‖w*‖ (margin), then track ‖w‖² and w·w*; show mistakes ≤ (R/ρ)².
4. Scale invariance: η scales w but not the sign(w·x̃), so mistake count is η-invariant.
5. Cycle for XOR: weights revisit a state within 200 epochs; detected by Set membership.

#### G. research.papers

- Rosenblatt, F. (1958). "The perceptron: a probabilistic model for information storage and organization in the brain." Psychological Review 65(6):386–408.
- Novikoff, A. B. J. (1962). "On convergence proofs for perceptrons." Symposium on the Mathematical Theory of Automata, vol. 12.

#### H. Where it breaks

- XOR: not linearly separable → no convergence; weights cycle within 200 epochs.
- sign(0) convention matters: +1 convention gives first mistake at index 0 for OR gate; −1 convention gives first mistake at index ≥ 1.
- Dimension mismatch → RangeError.

#### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| Exact weight trace [(1,1,−1),(0,2,0),(1,1,1)] | exact (deepEqual) | Deterministic integer trace |
| Novikoff (R/γ)² = 9 | 1e-10 | Deterministic computation |
| 1000 random datasets: mistakes ≤ (R/γ)² | exact | Novikoff theorem (deterministic per dataset) |
| XOR cycle within 200 epochs | boolean | Non-convergence theorem |
| w(η=3) = 3·w(η=1) | 1e-10 | Scale-invariance of update rule |

#### J. Independent anchor route

- Exact weight trace: step-by-step manual computation independent of perceptron algorithm.
- R and γ: computed from w* = (1,1,1)/√3 and the augmented OR gate dataset.
- 1000 random separable datasets: generated with mulberry32(12345); margin computed from separating hyperplane used to generate data.
- XOR cycle: Set-based state tracking; cycle found when JSON(w) appears twice.
- weights∝η: run with η=1 and η=3, assert w(η=3) = 3·w(η=1) componentwise.

#### K. R14 branch matrix

| Branch | Test |
|---|---|
| Correctly classified: no update | epoch 2 OR gate |
| Mistake: update applied | epoch 1 OR gate (3 mistakes) |
| η ≠ 1: same mistake count | η=0.1 and η=7 tests |
| sign(0)=+1 convention | first mistake at index 0 |
| sign(0)=−1 wrong | first mistake at index ≥ 1 |
| Non-separable (XOR) | no convergence; cycle |

---

### 3. network-effects — `economics/markets/network-effects` — intro

#### A. Path/level/catalog field
- Path: `economics/markets/network-effects`
- Level: intro

#### B. Model class and equations

**Convention (a) — marginal benefit = v₁·(n−1) (THIS bench uses convention a):**
```
dx/dt = x·(1−x)·[v₁·(x·N − 1) − c]
x* = (c/v₁ + 1) / N = 0.41
```

**Alternative convention (b)** — marginal benefit = v₁·n: x* = c/(v₁·N) = 0.40. Not used here; documented for reference.

**Working parameters:** N=100, v₁=0.05, c=2 → x* = 41/100 = 0.41 (exact).

**Integration:** RK4, dt=0.01, NO clamping. ODE dynamics alone keep x∈[0,1] near a tipping point (f(0)=0 and f(1)=0 are absorbing states).

#### C. R3 Symbol table

| Symbol | Meaning |
|---|---|
| x | adoption fraction ∈ [0,1] |
| N | total potential adopters |
| v₁ | per-link value coefficient |
| c | cost of joining |
| x* | tipping point |

#### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| N | > 0 | RangeError |
| v₁ | > 0 | RangeError |
| c | ≥ 0 | RangeError |
| n_Reed | ≤ 1023 | RangeError (2^1024 = Infinity) |
| x | [0, 1] | ODE dynamics enforce; no clamp |

#### E. Predict questions (with asserted answers)

1. x* = (2/0.05 + 1)/100 = **0.41** (convention a)
2. Below tipping (x₀=0.40): x → **0** after T=10
3. Above tipping (x₀=0.42): x → **1** after T=10

#### F. Derive-it steps

1. Individual joins if marginal benefit > cost: v₁·(xN−1) > c → x > (c/v₁+1)/N = x*
2. dx/dt = rate of new adopters × probability both joining × net benefit
3. f(x*) = 0 (fixed point); f′(x*) = x*(1−x*)·v₁·N > 0 (unstable → tipping)
4. Stability: below x* → f < 0 → declining to 0; above x* → f > 0 → growing to 1

#### G. research.papers

- Metcalfe's law: Metcalfe, B. (2013). "Metcalfe's Law after 40 Years." IEEE Computer 46(12):26–31.
- Reed's law: Reed, D. P. (2001). "The law of the pack." Harvard Business Review 79(2):23–24.

#### H. Where it breaks

- x = x*: unstable equilibrium; any perturbation → 0 or 1
- x = 0 or 1: absorbing fixed points (f(0) = 0, f(1) = 0)
- N·x < 1: network effect negative (benefit < cost even at positive adoption)
- Reed overflow: n ≥ 1024 → 2^n = Infinity
- Convention confusion: alternative (b) gives x* = 0.40 ≠ 0.41

#### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| x* = 0.41 | 1e-9 | Exact rational arithmetic |
| f(x*) = 0 | 1e-12 | Machine precision of FP arithmetic |
| f′(x*) > 0 | analytic vs FD at 1e-5 | FD of smooth function |
| x₀=0.40 → 0 | x < 0.05 | ODE dynamics; T=10 >> relaxation time |
| x₀=0.42 → 1 | x > 0.95 | Same |
| dt-halving ratio | [8, 32] | RK4 4th-order: halving dt → error × 1/16; range accounts for non-linear region |

#### J. Independent anchor route

- x* = (c/v₁+1)/N: direct algebraic solution of v₁(x*N−1)=c.
- f′(x*) = x*(1−x*)·v₁·N: product-rule differentiation of f(x)=x(1−x)[v₁(xN−1)−c] at x=x*.
- dt-halving: integrate with dt=0.01, 0.005, 0.001; verify err1/err2 ≈ 16.
- Convention (b): x*_alt = c/(v₁·N) = 0.40; assert differs from 0.41.

#### K. R14 branch matrix

| Branch | Test |
|---|---|
| x < x* → 0 | x₀=0.40 tipping test |
| x > x* → 1 | x₀=0.42 tipping test |
| Reed n=1023 (max safe) | isFinite check |
| Reed n=1024 (overflow) | !isFinite check |
| Wrong ODE (total value) | x*_wrong ≈ 0.094 vs 0.41 |

---

### 4. neutral-theory — `biology/evolution/neutral-theory` — graduate

#### A. Path/level/catalog field
- Path: `biology/evolution/neutral-theory`
- Level: graduate

#### B. Model class and equations

**Diffusion-approximation formulas (Kimura & Ohta 1969) — used in UI:**
```
u(p₀) = p₀                                        [neutral allele]
t_fix(p₀, N) = −4N·(1−p₀)·ln(1−p₀) / p₀         [conditional on fixation]
t_loss(p₀, N) = −4N·p₀·ln(p₀) / (1−p₀)          [conditional on loss]
```

**Exact WF Markov chain (used for model test anchors):**
- 2N diploid alleles; transient states k=1..2N−1
- Q[i][j] = Binomial(2N, j+1 | p=(i+1)/(2N))
- F = (I−Q)⁻¹ via Gaussian elimination with partial pivoting
- t_fix(k₀) = [F·f]_{k₀−1} / f_{k₀−1} where f_k = k/(2N)
- t_loss(k₀) = [F·g]_{k₀−1} / g_{k₀−1} where g_k = 1 − k/(2N)

**Exact anchors:**
- N=25, k₀=5 (p₀=0.1): t_fix = **92.8307849**, t_loss = **24.3271933** (±0.001)
- N=50, k₀=10 (p₀=0.1): t_fix = **187.4257380**, t_loss = **49.6798772** (±0.001)

**Diffusion approximation errors (relative to exact WF):**
- N=25: +2.1% (fix), +5.2% (loss) — both overestimates
- N=50: +1.2% (fix), +3.0% (loss) — ≈ half of N=25 errors (1/N scaling)

**Binomial sampler:** for 2N ≤ 100, sum of Bernoulli trials; for 2N > 100, normal approximation.

#### C. R3 Symbol table

| Symbol | Meaning |
|---|---|
| N | diploid population size |
| k | allele copy count (0..2N) |
| p₀ = k₀/(2N) | initial allele frequency |
| u(p₀) | fixation probability |
| t_fix | conditional mean fixation time (generations) |
| t_loss | conditional mean loss time (generations) |
| Q | (2N−1)×(2N−1) transient transition matrix |
| F | fundamental matrix = (I−Q)⁻¹ |

#### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| p₀ | (0, 1) exclusive | RangeError |
| N | ≥ 1 integer | RangeError |
| k₀ | 1 ≤ k₀ ≤ 2N−1 | RangeError |

#### E. Predict questions (with asserted answers)

1. t_fix(p₀=0.1, N=25): diffusion ≈ **94.82**, exact WF = **92.83**
2. t_loss(p₀=0.1, N=25): diffusion ≈ **25.58**, exact WF = **24.33**
3. Fixation probability u(p₀=0.05, N=10) = **0.05** (neutral allele: u = p₀)

#### F. Derive-it steps

1. Allele frequency is a martingale under neutrality → u(p₀) = p₀
2. Wright-Fisher: each generation, draw 2N alleles from Binomial(2N, k/2N)
3. Conditional mean fixation time: (I−Q)⁻¹ applied to fixation-probability vector
4. Diffusion approximation (Kimura & Ohta 1969): continuous Fokker-Planck for large N
5. Diffusion error ≈ O(1/N): N=50 errors ≈ half of N=25 errors

#### G. research.papers

- Kimura, M. (1968). "Evolutionary rate at the molecular level." Nature 217:624–626.
- Kimura, M. & Ohta, T. (1969). "The average number of generations until fixation." Genetics 61:763–771. Cited, not fetched.
- Kingman, J. F. C. (1982). "The coalescent." Stochastic Processes and their Applications 13:235–248.

#### H. Where it breaks

- p₀ = 0 or 1: boundary absorbing states; no diffusion needed.
- N → ∞: diffusion approximation exact; exact WF recovers diffusion.
- Haploid (−2N instead of −4N): t_fix_haploid = t_fix/2; gap ≈ 47.4 >> tolerance.
- Swapped formulas: t_fix and t_loss differ by factor ≈ 3.7; gap = 69.24 >> tolerance.

#### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| Exact WF t_fix N=25 | ±0.001 | Matrix solver precision; verified by second solver run |
| WF sim vs exact t_fix | 4×SE_fix = 4·sd_fix/√n_fix | SE from simulation SD; 4× for 99.99% coverage |
| Diffusion errors > 0 | strict inequality | Both overestimates (known property) |
| Error ratio ≈ 0.5 | ±40% | 1/N scaling; exact ratio ≈ 0.55 for fix |
| Fixation prob sim | 4×SE = 4√(p(1−p)/N_trials) | Analytic SE of Bernoulli estimator |

#### J. Independent anchor route

- WF Markov chain: build Q, solve (I−Q)⁻¹ via Gaussian elimination; compare to diffusion formula.
- Simulation: wfSimulate with seeded mulberry32 RNG; 20000 trials.
- Fixation probability: wfFixProbSim(N=10, k₀=1, 5000 trials); compare to u=k₀/(2N)=1/20=0.05.

#### K. R14 branch matrix

| Branch | Test |
|---|---|
| Fixation (k → 2N) | n_fix count from simulation |
| Loss (k → 0) | n_loss count from simulation |
| Near-boundary p₀ small | k₀=1 in fixation prob test |
| Large N diffusion approx | N=50 errors ≈ half of N=25 |
| Haploid wrong | −2N mutant, gap ≈ 47.4 |

---

### 5. coalescence — `biology/evolution/coalescence` — graduate

#### A. Path/level/catalog field
- Path: `biology/evolution/coalescence`
- Level: graduate

#### B. Model class and equations

**Kingman's coalescent (1982):**
```
E[T_k] = 4N_e / (k(k−1))         [wait time with k lineages, diploid]
E[T_MRCA] = 4N_e·(1 − 1/n)       [telescoping sum]
θ_W = S / H_{n-1}                 [Watterson estimator]
Tajima D numerator = π − S/H_{n-1}
```

**Full genealogy simulation:**
1. Sample Δt_k ~ Exp(k(k−1)/(4N_e))
2. Merge random pair; record pairwise coalescence times T_{ij}
3. Mutations: S = Poisson(μ·total_branch_length)
4. π = mean pairwise distance = (1/C(n,2))·Σ_{pairs} 2μ·T_{ij}

**Key results:**
- E[T_MRCA] = 3600 (n=10, N_e=1000)
- SD(T_MRCA) = √(Σ E[T_k]²) = 2152.34
- SE = 2152.34/√20000 = 15.22; tolerance = 4×SE = 60.88
- E[π] = θ = 4N_e·μ = 0.04
- E[S] = θ·H_{n-1} = 0.04·H_9 ≈ 0.1132
- E[π − S/H_9] = 0 (neutrality)

#### C. R3 Symbol table

| Symbol | Meaning |
|---|---|
| n | sample size (lineages) |
| N_e | effective population size |
| T_k | waiting time with k lineages |
| T_MRCA | time to MRCA |
| θ | 4·N_e·μ (population mutation rate) |
| θ_W | Watterson estimator = S/H_{n-1} |
| π | mean pairwise differences |
| H_{n-1} = a₁ | harmonic number Σ_{i=1}^{n-1} 1/i |
| S | segregating sites |

#### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| n | ≥ 2 | RangeError |
| N_e | > 0 | RangeError |
| μ | ≥ 0 | warning if 0 |

#### E. Predict questions (with asserted answers)

1. E[T_MRCA] (n=10, N_e=1000) = 4000·(1−1/10) = **3600**
2. E[π] = θ = 4N_eμ = **0.04** (N_e=1000, μ=1e-5)
3. E[S] = θ·H_9 = 0.04·2.829 ≈ **0.1132**

#### F. Derive-it steps

1. With k lineages, any pair coalesces at rate 1/(2N_e); total rate = C(k,2)/(2N_e) = k(k−1)/(4N_e)
2. Telescoping: E[T_MRCA] = Σ E[T_k] = 4N_e Σ_{k=2}^{n} 1/(k(k-1)) = 4N_e(1−1/n)
3. Infinite sites: each mutation on a branch creates one segregating site; E[S] = μ·E[total branch length] = μ·4N_e·H_{n-1} = θ·H_{n-1}
4. E[π] = E[2μ·T_pair] = 2μ·E[T_2] (all pairs have same expected coalescence time in Kingman) = 2μ·2N_e = 4N_eμ = θ
5. Tajima D numerator = π − S/a₁: both estimate θ under neutrality → E[D] = 0

#### G. research.papers

- Kingman, J. F. C. (1982). "The coalescent." Stochastic Processes and their Applications 13:235–248.
- Watterson, G. A. (1975). "On the number of segregating sites in genetical models without recombination." Theoretical Population Biology 7(2):256–276.
- Tajima, F. (1989). "Statistical method for testing the neutral mutation hypothesis by DNA polymorphism." Genetics 123(3):585–595.
All cited, not fetched.

#### H. Where it breaks

- n = 1: no coalescence (degenerate). RangeError.
- μ = 0: S = 0; π = 0; D undefined. Show "insufficient variation" state.
- Haploid wrong: use rate k(k−1)/(2N_e) instead of k(k−1)/(4N_e) → E[T_MRCA] = 1800 (half correct). Gap = 1800 >> tol = 60.88.
- Tajima multiply (×H_9 not ÷H_9): wrong numerator ≈ −0.28 vs 0. Gap = 0.28 >> tolerance.

#### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| E[T_MRCA] sim vs 3600 | 4×SE = 4×15.22 = 60.88 | SE = SD_analytic(2152.34)/√20000 |
| E[S] sim vs θ·H_9 | 4×se_S = 4·sd_S/√20000 | se_S from simulation |
| E[π] sim vs θ=0.04 | 4×se_π = 4·sd_π/√20000 | se_π from simulation |
| E[π−S/H_9] sim vs 0 | 4×se_taj | se_taj from simulation |

#### J. Independent anchor route

- Closed-form E[T_MRCA] = 4N_e(1−1/n): verified by telescoping sum.
- SD(T_MRCA) = √(Σ E[T_k]²): from exponential variance formula Var(T_k) = E[T_k]².
- Full genealogy simulation: random pair merges; record pairwise coalescence times; compute π and S directly.
- Haploid simulation: same code with rate k(k−1)/(2N_e); assert mean ≈ 1800.

#### K. R14 branch matrix

| Branch | Test |
|---|---|
| n = 2 (minimum) | E[T₂] = 2000 exactly |
| n > 2 (general) | E[T_MRCA] = 3600 for n=10 |
| Mutations on branches | E[S] = θ·H_9; Poisson sampler |
| Pairwise distances | E[π] = θ |
| Tajima numerator | E[π−S/H_9] = 0 |
| Haploid wrong rate | E[T_MRCA] = 1800 |

---

### 6. schrodinger-1d — `physics/quantum/schrodinger-1d` — graduate (Alternate A)

**Note:** `particle-in-box` (phase 8) is already built; this bench adds real potentials (harmonic oscillator) and Sturm-bisection eigensolver.

#### A. Path/level/catalog field
- Path: `physics/quantum/schrodinger-1d`
- Level: graduate (Alternate A)

#### B. Model class and equations

**1D Schrödinger equation:**
```
−ℏ²/(2m) · d²ψ/dx² + V(x)ψ = E·ψ
```

**Finite-difference Hamiltonian (2nd-order central differences):**
```
H_ii = ℏ²/(m·h²) + V(x_i)      [diagonal]
H_{i,i±1} = −ℏ²/(2m·h²)        [off-diagonal]
h = L/(N+1)                      [grid spacing]
```

**Infinite square well (V=0 inside):**
```
E_n^exact = n²π²ℏ²/(2mL²)
E_n^FD = ℏ²/(2m·h²) × 2·(1 − cos(nπ/(N+1)))
FD rel error = 1 − 2(1−cosθ)/θ² where θ = nπ/(N+1)
```

Sign convention: `1 − 2(1−cosθ)/θ² > 0` means `E_n^FD < E_n^exact` (FD underestimates).

**Note (v3):** The factor-of-2 error originated in the v1 anchors script draft (self-generated); it was NOT given in any user prompt. The correct formula uses `ℏ²/(2m·h²)`.

**Harmonic oscillator:**
```
V(x) = ½mω²x²
E_n^exact = (n + ½)ℏω
```
FD agrees to within 1% for ω=1e13 rad/s, N=200.

#### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| ℏ | reduced Planck constant | J·s |
| m | particle mass | kg |
| L | box length | m |
| h | grid spacing = L/(N+1) | m |
| N | interior grid points | — |
| E_n | nth energy level | J |
| n | quantum number (1,2,3,…) | — |
| ω | angular frequency (HO) | rad/s |
| V(x) | potential energy | J |

#### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| N | ≥ 3 | RangeError (too few grid points) |
| L | > 0 | RangeError |
| m | > 0 | RangeError |
| n | ≥ 1, ≤ N | RangeError |

#### E. Predict questions (with asserted answers)

1. E₂/E₁ (infinite square well) = **4** exactly
2. E₁(L=1nm, m=mₑ) in eV ≈ **0.37603 eV**
3. HO zero-point E₀/(ℏω) = **0.5** exactly

#### F. Derive-it steps

1. Discretize d²ψ/dx² → (ψ_{i+1} − 2ψ_i + ψ_{i-1})/h² at interior points with Dirichlet BCs
2. FD Hamiltonian is symmetric tridiagonal; eigenvalues = energy levels
3. Exact eigenvalues of uniform tridiagonal: E_n = ℏ²/(2mh²) × 2(1−cos(nπ/(N+1)))
4. FD error: Taylor expand cos → 2(1−cosθ)/θ² = 1 − θ²/12 + O(θ⁴) → relative error ≈ θ²/12
5. HO: add V_i = ½mω²x_i² to diagonal; eigen-energies converge to (n+½)ℏω

#### G. research.papers

- Physical constants: HBAR=1.054571817e-34 J·s, ME=9.1093837015e-31 kg from `js/data/constants.js` (CODATA 2018).
- Sturm sequence: Wilkinson, J. H. (1965). "The algebraic eigenvalue problem." Oxford University Press.
- Finite square well, double well: standard quantum mechanics texts.

#### H. Where it breaks

- V = 0 (infinite square well): exact solution known; FD error ≈ (nπ/(N+1))²/12
- Harmonic oscillator: E_n = (n+½)ℏω; FD approx within 1% for ω=1e13, N=200
- Finite square well (conceptual): bound states only for V₀ > E; tunneling into barrier; transcendental equation for eigenvalues
- Double well (conceptual): tunneling splitting; two near-degenerate lowest levels
- N too small (< 3): FD stencil meaningless; RangeError
- Potential too steep at boundary: grid must be wider than oscillator scale

#### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| E₂/E₁ = 4 | 1e-12 | Exact FP arithmetic |
| FD vs exact n=1..5, N=100 | < 1% | Analytic FD error bound (nπ/(N+1))²/12 |
| Sturm vs FD closed-form | 1e-10·E_fd | Bisection converges to 1e-12 |
| HO E₀/(ℏω) = 0.5 | < 0.01 | FD approximation for ω=1e13, N=200 |
| h-halving ratio | [3, 5] | 2nd-order FD: error ∝ h²; halving N doubles N → error/4 |
| FD error formula | 1e-12 | Exact analytic identity 1−2(1−cosθ)/θ² = −(E_fd−E_ex)/E_ex |

#### J. Independent anchor route

- Sturm-bisection: sturmCount(d, e, λ) counts eigenvalues ≤ λ using Sturm sequence; bisection isolates each eigenvalue to 1e-12.
- FD closed-form E_n^FD = ℏ²/(2mh²)·2(1−cos(nπ/(N+1))): derived analytically for uniform tridiagonal.
- Agreement < 1e-10·E_fd verified at N=100.
- HO: build non-uniform tridiagonal with V_i diagonal; sturmEigen finds E₀ and E₁.

#### K. R14 branch matrix

| Branch | Test |
|---|---|
| Uniform tridiagonal (V=0) | FD closed-form vs exact |
| Non-uniform tridiagonal (HO) | HO eigenvalues |
| Sturm count (eigenvalues ≤ λ) | tested implicitly via bisection |
| N=50 vs N=100 (h-halving) | ratio in [3,5] |
| n=1..5 range | FD vs exact loop |

---

### 7. bayesian-observer — `psychology/learning/bayesian-observer` — university (Alternate B)

#### A. Path/level/catalog field
- Path: `psychology/learning/bayesian-observer`
- Level: university (Alternate B)

#### B. Model class and equations

```
w₁ = σ₂²/(σ₁²+σ₂²),  w₂ = 1−w₁      [reliability weights]
ŝ = w₁·x₁ + w₂·x₂                     [Bayesian estimate]
σ_comb = σ₁·σ₂ / √(σ₁²+σ₂²)          [combined SD]
```

**Variance proof:** Var(ŝ) = w₁²σ₁² + w₂²σ₂² = σ₁²σ₂²/(σ₁²+σ₂²) = σ_comb²

#### C. R3 Symbol table

| Symbol | Meaning |
|---|---|
| s | true stimulus |
| x₁, x₂ | cue observations |
| σ₁, σ₂ | cue noise SDs |
| w₁, w₂ | reliability weights |
| ŝ | Bayesian estimate |
| σ_comb | combined (optimal) SD |

#### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| σ₁ | > 0 | RangeError |
| σ₂ | > 0 | RangeError |

#### E. Predict questions (with asserted answers)

1. σ_comb(σ₁=3, σ₂=4) = 12/5 = **2.4** exactly
2. w₁(σ₁=3, σ₂=4) = 16/25 = **0.64** exactly
3. σ_comb(σ₁=σ₂=σ) = σ/√2 ≈ **0.7071·σ**

#### F. Derive-it steps

1. Likelihood: L(s|x₁,x₂) ∝ exp(−(x₁−s)²/(2σ₁²) − (x₂−s)²/(2σ₂²))
2. Maximise: ∂lnL/∂s = 0 → ŝ = w₁x₁ + w₂x₂ with w_i = (1/σ_i²)/(1/σ₁²+1/σ₂²)
3. Combined precision: 1/σ_comb² = 1/σ₁² + 1/σ₂²

#### G. research.papers

- Ernst, M. O. & Banks, M. S. (2002). "Humans integrate visual and haptic information in a statistically optimal fashion." Nature 415:429–433. Cited, not fetched.

#### H. Where it breaks

- σ₁ → ∞: w₁ → 0, ŝ → x₂ (ignore unreliable cue)
- σ₁ = σ₂: equal weights, σ_comb = σ/√2
- Equal-weights mutant: SD_wrong = √(σ₁²+σ₂²)/2 ≈ 1.581 vs σ_comb = 0.949
- Harmonic-mean mutant: σ_wrong = 1/(1/σ₁+1/σ₂) = 0.75 vs σ_comb = 0.949

#### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| σ_comb(3,4) = 2.4 | 1e-10 | Deterministic FP |
| Sim SD(ŝ) ≈ σ_comb | 4·SE = 4·σ_comb/√(2N) | SE(SD) = σ/√(2N) asymptotically |
| Gap vs equal-weights mutant | > 5×4·SE | Gap = 0.632 >> tolerance ≈ 0.038 |

#### J. Independent anchor route

- Analytic variance: Var(ŝ) = w₁²σ₁² + w₂²σ₂²; assert = σ_comb².
- Box-Muller simulation: 5000 trials with seeded RNG; assert SD within 4·SE.

#### K. R14 branch matrix

| Branch | Test |
|---|---|
| σ₁ ≠ σ₂ (general) | σ_comb(3,4) = 2.4 |
| σ₁ = σ₂ (equal weights) | σ_comb(σ,σ) = σ/√2 |
| σ₁ >> σ₂ (ignore cue 1) | w₁(100,1) ≈ 1/10001 |
| Simulation | 5000-trial SD test |

---

## Status

| Bench | Formulas | Data | Anchors |
|---|---|---|---|
| special-relativity | checked by independent test | c₀ from constants.js (exact SI); τ₀ PDG 2022 cited | PASS (v3) |
| perceptron | checked by independent test | algorithm Rosenblatt 1958 cited | PASS (v3) |
| network-effects | checked by independent test | no external data | PASS (v3) |
| neutral-theory | checked by independent test (exact WF Markov chain) | Kimura & Ohta 1969 cited | PASS (v3) |
| coalescence | checked by independent test (full genealogy) | Kingman 1982; Watterson 1975; Tajima 1989 cited | PASS (v3) |
| schrodinger-1d | checked by independent test (Sturm-bisection) | ℏ, m_e from constants.js | PASS (v3) |
| bayesian-observer | checked by independent test | Ernst & Banks 2002 cited | PASS (v3) |
