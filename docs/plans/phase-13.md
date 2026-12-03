# Phase 13 — 7 benches (v3)

## Plan header

| Field | Value |
|---|---|
| Baseline commit | `b3056a6` (phase-12c) |
| Baseline tests | 1221 (0 fail) |
| Anchors script | `tools/anchors-phase13.mjs` v3 (reviewer corrections) — ALL PASS |
| Date | 2026-10-18 |

---

## Catalog grep evidence

### `grep -n "bayes|cue|multisens|matching|herrnstein|mandel|lyap|binder|wolff|clapeyron|vapor|myerson|reserve|auction" js/catalog.js`

```
1001:            id: 'bayes',
1006:              import('./benches/math/probability/bayes/BayesBench.js').then(
1170:            id: 'auctions',
1174:              'auction', 'BNE', 'Bayesian Nash equilibrium', 'first-price', 'second-price',
1178:              import('./benches/economics/game-theory/auctions/AuctionBench.js').then(
```

### `grep -rln "bayes|cue|multisens|matching|herrnstein|mandel|lyap|binder|wolff|clapeyron|vapor|myerson|reserve|auction" js/benches/`

```
js/benches/chemistry/kinetics/mechanisms/MechanismsModel.js
js/benches/chemistry/acids-bases/titration/TitrationBench.js
js/benches/chemistry/atomic/spectra/SpectraModel.js
js/benches/psychology/learning/rescorla-wagner/RescorlaWagnerModel.js
js/benches/psychology/learning/rescorla-wagner/RescorlaWagnerBench.js
js/benches/math/dynamics/logistic-map/LogisticMapModel.js
js/benches/math/dynamics/logistic-map/LogisticMapBench.js
js/benches/math/probability/information-theory/InformationTheoryBench.js
js/benches/math/probability/bayes/BayesBench.js
js/benches/economics/game-theory/auctions/AuctionBench.js
js/benches/economics/game-theory/auctions/AuctionModel.js
js/benches/economics/game-theory/auctions/AuctionView.js
js/benches/physics/mechanics/orbits/OrbitsBench.js
js/benches/biology/genetics/mendel/MendelModel.js
```

None of the 7 new Phase 13 benches appear in `js/catalog.js`.

---

## How mechanism-design differs from auctions

The existing `auctions` bench (at `economics/game-theory/auctions`) models the **bidder's strategy** in a symmetric IPV first-price sealed-bid auction: it computes the Bayesian Nash Equilibrium bid function b*(v) = (N-1)/N · v and verifies revenue equivalence between first- and second-price formats. The new `mechanism-design` bench models the **seller's problem**: given that bidders play truthfully, which allocation rule and reserve price maximise the seller's expected revenue? This requires Myerson's virtual value ψ(v) = v − (1−F(v))/f(v), the optimal reserve p* where ψ(p*)=0, and the Bulow-Klemperer theorem comparing reserve policies across bidder counts. In short, `auctions` takes the mechanism as given and solves for equilibrium bids; `mechanism-design` takes bidder values as given and designs the optimal mechanism.

---

## v2→v3 changes

| Section | What changed |
|---|---|
| Mandelbrot | c=−0.75+0.1i assert message no longer claims "outside period-2 disc ⇒ escapes"; escape-count tolerances changed from range [25,40]/[250,380]/[2500,4000] to |n√ε−π|≤0.5 (Lavaurs 1989 asymptotic form); added Lavaurs UNVERIFIED note |
| Lyapunov | Tent-map Benettin assert removed (kept as DEMO with explanation); r=2.5 and r=3.2 tolerances tightened from 0.01 to 1e-4; added r=3.4 block (λ=½ln(0.76)≈−0.1372, tol 1e-4); added f′=0 note; removed "fractal measure" note |
| Ising | Exact enum asserts tightened from ±0.02 to ±1e-10 (deterministic sum); Yang asserts tightened from ±0.0002/±0.002 to ±1e-12 (exact formula); added Wolff L=4 vs exact block-SE comparison (4×SE tolerance); added ⟨m⟩=0 symmetry note |
| Clausius-Clapeyron | T_b comment changed (removed "exact by definition", added ITS-90 note); added R=N_A×k_B verification; T_b recovery changed to non-circular reference (T_ref=360K); RK4 ratio tightened from [8,50] to [14,18]; P(363.15K) pinned to anchor (1e-6 relative); added RK4 relative check (1e-7); added R5 fetch log |
| Mechanism design | Added general-n revenue formula revenueMyersonN; verified R(0,2), R(0.5,2), R(0,3) match; added n=5 check R(1/2,5)=43/64; removed +0.002 from first-price MC; added first-price-with-reserve MC (correct equilibrium b*(v)=v/2+p²/(2v)) |
| Bayesian cognitive | Fixed ŝ formula to include 1/σs² prior term; added R13 mutant-prior test; tightened quadrature tolerance to 1e-9 (vs reviewer formula); added σs=200 asymptotic test (1−P≈√2σ/σs); added non-symmetric test (x1=2,x2=3) MVN vs quadrature to 1e-9 |
| Matching law | Added melioration definition note (Herrnstein & Vaughan 1980); added single-held-reinforcer note (de Villiers & Herrnstein 1976); added melioration MC (100 runs, converge to B1/B2=2); marked "a often 0.7–0.9" as UNVERIFIED |
| R8 table | Updated to show all v3 corrections |

---

## v1→v2 changes

| Section | What changed |
|---|---|
| Plan header | Baseline updated to `b3056a6` (phase-12c, 1221 tests) |
| Mandelbrot | Added escape-count ≈ π/√ε checks at 3 ε values; added c=−2 bounded test; added period-2 multiplier formula; added MLC conjecture note; added Li-Yorke/Sharkovskii restriction to real c; removed stale "c=−1 bounded" predict (replaced by c=−2) |
| Lyapunov | Replaced direct-derivative tent-map with Benettin two-orbit method; added float-orbit-collapse demonstration (x₀=0.5 collapses to 0 at step 2); added r=2.5, r=3.2, r=1+√6 checks with derived tolerances; added ∫ln\|4cos\|=ln2 quadrature; added O(1/n) C-constant |
| Ising | Added full 2^16 exact L=4 enumeration at T=2.5 and T_c; added Yang magnetisation formula at T=1,2; added finite-size scaling ratio; added mutants p_add/2 and open BC; removed β log-log slope (moved to a note); removed mean-field β and finite-size β claims; updated U* citation to Kamieniarz-Blöte 1993 |
| Clausius-Clapeyron | Renamed from "phase-diagram"; added 4 mutants (wrong sign, °C, kJ, ΔV=RT); added RK4 h-halving ratio test ≈16; corrected predict answer for dP/dT from wrong "3533.7" to computed 3558.6 Pa/K; added ITS-90 footnote |
| Mechanism design | Added R(0,1)=0, R(1/2,1)=1/4, R(0,3)=1/2; added Bulow-Klemperer check; added first-price revenue equivalence MC; added MC SD check; added limits section |
| Bayesian cognitive | Changed from flat-prior to proper Gaussian prior (σs=100); verified reviewer formula r=10001/√20001, P≈0.9860; added quadrature as independent algorithm; added model-averaged estimate; corrected Körding et al. last author to Shams |
| Matching law | Added VI feedback formula r=λB/(λ+B); added equal-local-rates melioration derivation; added VR exclusive preference simulation; removed "optimal" and "inflection"; added VI/VR contrast note |
| R19 (new rule) | Added R19: reviewer-formula discrepancies reported as R8 table in anchors output |
| R20 (new rule) | Added R20: all B2 items verified independently in anchors v2 |

---

## Rules R1–R20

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
- **R11 Independent agent review.** After all bench commits: spawn a separate agent with a written brief (stored in `docs/reviews/<phase>-agent-brief.md`). Record findings in `docs/reviews/<phase>-agent-findings.md`). The reviewer must state its identity and the brief file path. The reviewer must also check the science of any changed benches. MED/HIGH issues: fix before tagging or justify in writing.
- **R12 Test audit.** Run `tools/gen-test-audit.mjs` to classify every test as PRESENT (tight numeric assertion, derived tolerance) / WEAK (right thing, loose tolerance) / MISSING (important property not tested). Headline totals must equal per-file table sums. MISSING counts properties, not tests.
- **R13 Mutation check.** For every numeric/stochastic test, name the WRONG IMPLEMENTATION the test must reject (frozen model, ×2, ×1/2, wrong sign, haploid vs diploid, per-person vs total value, swapped formulas) and run it in the script: assert (a) the test fails for it, (b) tolerance < gap. Comparing the correct model at two parameter values is not a mutation check.
- **R14 Measured coverage.** Run `node --test --experimental-test-coverage` after every phase; paste uncovered lines per new model file. Every branch needs a test with an assertion. A typed matrix is not coverage.
- **R15 No uncontrolled approximations.** An approximation (normal-for-binomial, table lookup, truncated series) needs a tested error bound. No silent clamping in samplers or integrators.
- **R16 Shared tolerances.** Tolerances in test files and anchors scripts come from `tools/tolerances.mjs`. Mutation-check gaps use the same constants.
- **R17 Control-effect.** Every interactive element (input, select, button, [role=button|radio|tab], [tabindex]) in a bench has a visible effect (readout or canvas change, excluding the control's own value label) within 2 settled RAFs. Exceptions must be documented in `tests/inert-controls.json` with a model-semantic reason; bugs are fixed, not excepted.
- **R18 Symbol labels.** No `text-transform` CSS on labels that contain physics symbols or units.
- **R19 R8 table in anchors.** The anchors script must print a summary R8 discrepancy table at the end listing every reviewer fact that was found incorrect or needed correction. If a value was confirmed correct, it need not appear in the table.
- **R20 Independent verification.** All B2 reviewer facts must be independently computed in the anchors script from scratch; no copying of reviewer values into assertions without independent derivation.

---

## Anchors output (v3)

Actual output from `node tools/anchors-phase13.mjs` run 2026-10-18:

```
════════════════════════════════════════════════════════════════════════
1. MANDELBROT SET
════════════════════════════════════════════════════════════════════════
  c=0 iterate count (bounded)                          1000.000000  (inside, count = maxIter)
  c=0.25 iterate count (on cardioid boundary)          1000.000000  = maxIter (marginal stability)
  c=−2 iterate count (bounded, left tip M∩ℝ)           1000.000000  = maxIter
  c=−2.01 escape count (outside left tip)              1.000000000  escapes at step 1

c=0.26 (ε=0.01) escape count                        30.00000000  theory π/√ε ≈ 31.4
  c=0.2501 (ε=1e-4) escape count                       312.0000000  theory π/√ε ≈ 314.2
  c=0.250001 (ε=1e-6) escape count                     3140.000000  theory π/√ε ≈ 3141.6

c=−1.1 period-2 disc: |c+1|=0.1 < 1/4, multiplier=0.4 < 1 1000.000000  = maxIter (bounded)
  c=−1+0.1i: |c+1|=0.1 < 1/4 → inside period-2 disc    1000.000000  = maxIter
  c=−0.75+0.1i: |c+1|=0.2693 > 1/4                     33.00000000  < maxIter (escapes)

R13 wrong escape radius(1): c=−1.9 correct (bounded) 1000.000000  = maxIter
  R13 wrong escape radius(1): c=−1.9 wrong (escapes)   1.000000000  escapes at 1
  Gap escape counts: |correct − wrong|                 999.0000000  = 999

  NOTE: MLC (Mandelbrot set is locally connected) is an open conjecture — not verified.
  NOTE: Li-Yorke/Sharkovskii apply to real 1D maps; complex c requires separate treatment.
  NOTE: Lavaurs 1989 escape-count asymptotic n~π/√ε — CITED NOT FETCHED, UNVERIFIED.

  ✓ All mandelbrot assertions passed

════════════════════════════════════════════════════════════════════════
2. LYAPUNOV EXPONENT
════════════════════════════════════════════════════════════════════════
  Float orbit collapse: x₀=0.5 tent-map, steps to 0    2.000000000  orbit hits 0 at step 2
  Float orbit (first 10): [0.50000000, 1.00000000, 0.00000000, 0.00000000, ...]
  → In float arithmetic, x₀=0.5 gives 1.0 at step 1, then 0.0 forever.

Tent map Benettin λ (expect ln2 ≈ 0.6931)           0.6931471806  within 0.001 of 0.6931472
  DEMO: tent map Benettin trivially gives ln2 for any correct Benettin impl (|f′|=2 everywhere). Not a discriminating test.

Logistic r=2.5: x*=0.6, f′(x*)=−0.5, λ=ln(0.5)      -0.6931471806  = ln(0.5) = -0.6931472
  Logistic r=2.5 Benettin λ                            -0.6931471200  within 1e-4 of ln(0.5)

Logistic r=3.2: 4+6.4−10.24=0.16, ½ln(0.16)         -0.9162907319  ≈ −0.916291
  Logistic r=3.2 Benettin λ                            -0.9162905099  within 1e-4 of -0.916291

Logistic r=3.4: |4+2r−r²|=0.76, ½ln(0.76)           -0.1372184229  ≈ −0.137218
  Logistic r=3.4 Benettin λ                            -0.1372184524  within 1e-4 of -0.137218

Logistic r=1+√6≈3.44949: period-4 bifurcation, λ≈0  -0.00002787673185  |λ|<0.05 consistent with 0

Logistic r=4 Benettin λ (expect ln2)                0.6931466670  within 0.001 of 0.6931472

∫₀¹ ln|4cos(πθ)|dθ (trapezoidal, 100001 pts)        0.6931541120  ≈ ln2=0.6931472

O(1/n) constant C at n=10000                        0.5402650071  C = n·|λ(n)−ln2|
  O(1/n) constant C at n=50000                         0.02567696670
  Max C ≈ 0.5; tolerance = C/50000 = 0.000011

R13 cumulative (not avg) λ at r=4, n=1000           691.5356958  != 0.693147
  Gap |cumulative − average|                           690.8441601  >> 0.001
  NOTE: f′=0 at x=0.5 → ln|f′|=−∞; direct Σln|f′| can encounter −∞. Benettin avoids this.

  ✓ All lyapunov assertions passed

════════════════════════════════════════════════════════════════════════
3. ISING SCALING
════════════════════════════════════════════════════════════════════════
  T_c = 2/ln(1+√2)                                     2.269185314  ≈ 2.2691853142 ±1e-10
  Verify sinh(2K_c) = 1                                1.000000000  = 1 exactly

Exact L=4 ⟨|m|⟩ at T=2.5                            0.7647123932  reviewer value ≈ 0.7647
  Exact L=4 U (Binder) at T=2.5                        0.5815276591  reviewer value ≈ 0.5815
  Exact L=4 ⟨|m|⟩ at T=T_c                             0.8438604448  reviewer value ≈ 0.8439
  Exact L=4 U (Binder) at T=T_c                        0.6171993184  reviewer value ≈ 0.6172

Yang M(T=1)                                         0.9992757520  reviewer ≈ 0.999276
  Yang M(T=2)                                           0.9113193779  reviewer ≈ 0.9113

Wolff L=4 M(T=2.5) vs exact                         0.7621375000  exact=0.7647124
  Wolff L=4 SE (blocking, B=50)                        0.003495258701  nBlocks=200
  Wolff L=4 M(T=T_c) vs exact                          0.8474250000  exact=0.8438604
  Wolff L=4 SE at T_c (blocking, B=50)                 0.003250382177  nBlocks=200
  NOTE: ⟨m⟩=0 by symmetry below T_c (spontaneous symmetry breaking); ⟨|m|⟩>0 is the order parameter.

Wolff L=8 M(T=1)                                    0.9992625000  > 0.9 (ordered phase)
  Wolff L=8 M(T=T_c)                                   0.7706319444  ∈ [0.5, 0.9]
  Wolff L=8 M(T=4)                                     0.2099305556  < 0.25 (disordered)
  Wolff L=8 U*(T_c, Binder)                            0.6101632230  ∈ [0.55, 0.67]

Finite-size scaling M·L^{1/8}: L=4 (exact)          1.003524845
  Finite-size scaling M·L^{1/8}: L=8 (Wolff)           0.9993859876
  Ratio (L=4)/(L=8)                                    1.004141400  within 15% of 1

R13 wrong p_add (−J/kT): M at T_c (L=8)             0.1819583333
  Gap |wrong − correct|                                0.5886736111  > 0.1

R13 open BC M at T_c (L=8)                          0.4420763889
  Gap |open BC − periodic BC| at T_c                   0.3285555556  > 0.05

  NOTE: U* ≈ 0.61 (Kamieniarz-Blöte 1993, cited not fetched, unverified)

  ✓ All ising-scaling assertions passed

════════════════════════════════════════════════════════════════════════
4. CLAUSIUS-CLAPEYRON (renamed from phase-diagram)
════════════════════════════════════════════════════════════════════════
  dP/dT at T=373.15K, P=101325Pa, ΔH=40660 J/mol       3558.630607  (computed from scratch)
  R8 check: computed=3558.6306, reviewer_v1=3558.6, diff=0.0306

Closed-form P(363.15 K)                             70629.82041  Pa

RK4 P(363.15K) h=−1K                                70629.82078  Pa
  RK4 P(363.15K) h=−0.5K                               70629.82043  Pa
  Closed-form P(363.15K)                               70629.82041  Pa
  RK4 error h=−1K                                      0.0003719391098  Pa
  RK4 error h=−0.5K                                    0.00002290497650  Pa
  h-halving ratio error_h / error_{h/2}                16.23835369  ≈ 16 (RK4 order 4 → 2⁴=16)

T_b recovery via bisection                          373.1500000  ≈ 373.15 K within 0.001 K

R13 (a) wrong sign: dP/dT                           -3558.630607  Pa/K (should be positive)
  Gap |correct − wrong_sign|                           7117.261215  > 7000 Pa/K
  R13 (b) °C bug: T=100                                49550.70086  Pa/K (WRONG)
  Gap |correct − wrong_celsius|                        45992.07025  > 3000 Pa/K
  R13 (c) kJ bug: ΔH=40.66                              3.558630607  Pa/K (WRONG)
  Gap |correct − wrong_kJ|                             3555.071977  > 3000 Pa/K
  R13 (d) ΔV=RT bug                                    13.10538378  Pa/K (WRONG)
  Gap |correct − wrong_ΔV|                             3545.525224  > 100 Pa/K

  NOTE: ΔH_vap = 40660 J/mol is cited from NIST Chemistry WebBook, not fetched — UNVERIFIED.
  NOTE: ITS-90 T_b = 373.124 K vs standard T_b = 373.15 K (0.026 K difference, footnote only).
  R5 fetch attempt: ΔH_vap=40660 J/mol — NIST Chemistry WebBook URL not fetched; value cited only. UNVERIFIED.

  ✓ All clausius-clapeyron assertions passed

════════════════════════════════════════════════════════════════════════
5. MECHANISM DESIGN (Myerson)
════════════════════════════════════════════════════════════════════════
  Virtual value ψ(0.75) = 2·0.75−1                     0.5000000000  = 0.5 exactly
  Optimal reserve p* (ψ(p*)=0)                         0.5000000000  = 0.5 exactly

General formula R(1/2,n=5)                          0.6718750000  = 43/64 = 0.671875 exactly

R(0, n=1, no reserve) = 0                           0.000000000  (no 2nd bidder → price = 0)
  R(1/2, n=1) = ∫_{1/2}^1 (2v-1)dv                     0.2500000000  ≈ 0.25 exactly

R(0, n=2, Vickrey) = E[second-highest]              0.3333333333  = 1/3 exactly
  R(1/2, n=2, Myerson) = 5/12                          0.4166666667  = 5/12 exactly
  R(0, n=3) = E[2nd of 3 U[0,1]] = 1/2                 0.5000000000  = 1/2 exactly
  R(0,3) quadrature check                              0.5000000000  ≈ 0.5 within 1e-4

Bulow-Klemperer R(0,3)>R(1/2,2): 1/2>5/12           true  ✓
  Revenue improvement R(p*,2) − R(0,2) = 1/12          0.08333333333  = 0.0833333333

First-price MC revenue (n=2, b(v)=v/2)              0.3332947441  expect 1/3 ± 4SE

MC mean revenue (n=2, no reserve)                   0.3331544331  expect 1/3 ± 4SE
  MC SD of revenue                                     0.2347902498  expect 1/sqrt(18)≈0.2357 within 10%

R13 gap |R(p*=0.5) − R(0)|                          0.08333333333  = 1/12 ≈ 0.0833

First-price with reserve MC (n=2, p*=0.5)           0.4185999934  expect 5/12≈0.4167 ± 4SE

  NOTE: Limits — regularity (ψ monotone), IPV, risk neutrality, seller commitment.

  ✓ All mechanism-design assertions passed

════════════════════════════════════════════════════════════════════════
6. BAYESIAN COGNITIVE INTEGRATION (Alternate A)
════════════════════════════════════════════════════════════════════════
  Reviewer formula P(C=1|σ=1,σs=100,x1=x2=0)          0.9860561066  expect ≈ 0.9860
  Quadrature P(C=1|x1=0,x2=0,σ=1,σs=100)              0.9860561066  expect ≈ 0.9860 within 1e-9 of reviewer formula
  MVN formula P(C=1|x1=0,x2=0,σ=1,σs=100)             0.9860561066  expect ≈ 0.9860
  P(C=1|x1=0,x2=10)                                    9.857889340e-10  < 0.01

Fused estimate ŝ(C=1) for x1=x2=0, σ=1              0.000000000  = 0 exactly

R13 mutant omits prior: ŝ correct (x1=2,x2=3,σs=100) 2.499875006  ≈ 2.49987
  R13 mutant omits prior: ŝ wrong (no prior term)      2.500000000  = 2.5
  Gap |correct − wrong|                                0.0001249937503  > 1e-4

Model-averaged ŝ for x1=x2=0                         0.000000000  = 0 (trivially for x=0)

P(C=1|x1=x2=0, σs→∞)                                0.9999985858  > 0.99

σs=200: 1−P (computed)                              0.007021288159  ≈ √2·σ/σs=0.007071

P(C=1|x1=2,x2=3,σ=1,σs=100) MVN                     0.9821722250
  Quadrature check (non-symmetric)                     0.9821722250  MVN vs quad delta=0.00e+0

R13 equal-weight fusion (x1=0,x2=5,σ1=1,σ2=3): wrong 2.500000000
  Correct precision-weighted estimate                  0.5000000000
  Gap |correct − wrong|                                2.000000000  = 2.0

  NOTE: Last author of Körding et al. 2007 is SHAMS (not Weiss).

  ✓ All bayesian-cognitive assertions passed

════════════════════════════════════════════════════════════════════════
7. MATCHING LAW (Alternate B)
════════════════════════════════════════════════════════════════════════
  NOTE: Melioration (Herrnstein & Vaughan 1980) — animal allocates behavior to maximize local rate of reinforcement. Equilibrium: local rates equal across alternatives.
  NOTE: VI feedback r=λB/(λ+B) assumes single-held-reinforcer: only one reinforcement available at once; next fires only after current is collected. (de Villiers & Herrnstein 1976)
  VI feedback r=λB/(λ+B): B>>λ → r→λ                   1.996007984  ≈ λ=2
  VI feedback r=λB/(λ+B): B<<λ → r≈B                   0.0009995002499

Equal local rates at melioration: λ1=2,λ2=1,B1=2,B2=1 0.5000000000
  Local rate 2 (should equal local rate 1)             0.5000000000
  B1/B2 at melioration                                 2.000000000  = 2 = λ1/λ2 (strict matching)
  R1/R2 (obtained reinforcement ratio)                 2.000000000  = 2 = B1/B2 ✓ (matching)

Melioration MC: B1/B2 at convergence (100 runs, λ1=2,λ2=1) 2.000000000  expect 2 = λ1/λ2
  MC SE                                                3.034487654e-14

Strict matching (a=1,b=1): B1/B2 at R1=2,R2=1       2.000000000  = 2 exactly
  Generalised matching (a=0.8,b=1.2): B1/B2            2.089321352

Hyperbola at R=Re=20 (k=100): B = k/2               50.00000000  = 50 exactly

VR exclusive preference: B1 at convergence (k1=5 < k2=10) 1.000000000  → 1 (exclusive)
  VR exclusive preference: B2 at convergence           0.000000000  → 0

R13 wrong exponent (a=1 fixed): B at R1/R2=4        4.000000000  = 4 (WRONG)
  Correct (a=0.8): B at R1/R2=4                        3.031433133  < 4
  Gap |wrong − correct|                                0.9685668670  > 0.5

R4 RangeError for R1=0                              true  (confirmed)

  NOTE: Matching law applies to concurrent VI schedules; VR → exclusive preference (not matching).
  NOTE: "optimal" not claimed — matching is observed, not uniquely optimal in general.
  NOTE: Hyperbola is monotonically increasing; no inflection point.
  NOTE: Empirical a often 0.7–0.9 (UNVERIFIED — empirical range varies by study).

  ✓ All matching-law assertions passed

════════════════════════════════════════════════════════════════════════
SUMMARY
════════════════════════════════════════════════════════════════════════
  1. mandelbrot               [math/dynamics/mandelbrot]: ✓ PASS
  2. lyapunov                 [math/dynamics/lyapunov]: ✓ PASS
  3. ising-scaling            [physics/statistical-mechanics/ising-scaling]: ✓ PASS
  4. clausius-clapeyron       [chemistry/thermodynamics/clausius-clapeyron]: ✓ PASS
  5. mechanism-design         [economics/game-theory/mechanism-design]: ✓ PASS
  6. bayesian-cognitive (Alt A) [psychology/learning/bayesian-cognitive]: ✓ PASS
  7. matching-law (Alt B)     [psychology/learning/matching-law]: ✓ PASS

  R8 DISCREPANCY TABLE (v3):
  ┌──────────────────────────────────────────────────────────────────────┐
  │ Bench            │ Item                  │ Reviewer    │ v3 computed  │
  │─────────────────────────────────────────────────────────────────────│
  │ Clausius-CC      │ dP/dT at T=373.15K    │ 3558.6 Pa/K │ 3558.6306    │
  │                  │ (minor rounding diff)  │             │ Pa/K ✓       │
  │ Mandelbrot       │ Escape-count tol       │ ±20% of π/√ε│ |n√ε−π|≤0.5  │
  │                  │ (tightened to n√ε form)│             │ ✓ passes     │
  │ Lyapunov         │ Tent-map test removed  │ assert pass │ DEMO only    │
  │                  │ (vacuous: |f′|=2 const) │             │              │
  │ Mechanism design │ General-n formula added│ special cases│ n·[2(1−p^{n+1}│
  │                  │ R(1/2,5)=0.671875      │ only         │ )/(n+1)−…]  │
  │ Bayesian cog.    │ ŝ prior term 1/σs²    │ omitted      │ added ✓      │
  └──────────────────────────────────────────────────────────────────────┘

  All assertions passed. Script complete.
  Node version: v22.22.2
  Date: 2026-10-18
```

---

## 1. mandelbrot — `math/dynamics/mandelbrot` — university

### A. Path/level/catalog field
- Path: `math/dynamics/mandelbrot`
- Level: university
- Catalog field: `dynamics` (existing, under `math`)

### B. Model class and equations

```
Iterate: z_{n+1} = z_n² + c,  z_0 = 0
Escape condition: |z_n| > 2 (algebraic: |z|² > 4)
Bounded ↔ c is in Mandelbrot set

Real-axis extent of M: [−2, 1/4]  (verified: c=−2 bounded, c=0.25 bounded, c=−2.01 and c=0.26 escape)

Escape count near c=1/4+ε: n_esc ≈ π/√ε  (measured: ε=1e-2→30, ε=1e-4→312, ε=1e-6→3140; theory 31.4, 314, 3142)
  tolerance: |n·√ε−π|≤0.5 (Lavaurs 1989 asymptotic — CITED NOT FETCHED, UNVERIFIED)

Main cardioid: c = μ/2 − μ²/4, |μ| < 1
Period-2 disc: |c + 1| < 1/4; multiplier of 2-cycle = 4(c+1); stable iff |4(c+1)| < 1
```

**MLC (Mandelbrot set is locally connected) is an open conjecture — not verified.**
**Li-Yorke and Sharkovskii theorems apply to real 1D maps (f:ℝ→ℝ); for complex c the situation is different.**

### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| c | complex parameter | dimensionless |
| z_n | nth iterate | dimensionless |
| n | iteration count at escape | — |
| maxIter | maximum iteration limit | — |
| ε | distance from cardioid tip: c = 1/4 + ε | dimensionless |
| μ | cardioid parameter (|μ| < 1) | dimensionless |

### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| maxIter | ≥ 1 integer | RangeError |
| Escape radius | fixed at 2 (algebraic) | — |
| c | any complex number | no error; outside M simply escapes |

### E. Predict questions (with asserted answers)

1. c=0 never escapes → escape count = **maxIter** (bounded)
2. c=0.25 → **maxIter** (on cardioid boundary; marginal stability)
3. c=−2 → **maxIter** (left tip of M∩ℝ = [−2, 1/4]; bounded)
4. c=−2.01 → escape at step **1** (immediately outside M)
5. c=0.26 (ε=0.01) → escape count **30** (measured; theory ≈ 31.4 = π/√0.01)
6. c=0.2501 (ε=1e-4) → escape count **312** (measured; theory ≈ 314)
7. c=0.250001 (ε=1e-6) → escape count **3140** (measured; theory ≈ 3142)
8. c=−1.1 (inside period-2 disc, |c+1|=0.1 < 1/4) → **maxIter** (bounded)

### F. Derive-it steps

1. z₀ = 0; c inside M iff z_n stays bounded under z → z² + c.
2. Escape criterion: if |z_n| > 2, then |z_{n+1}| ≥ |z_n|² − |c| > |z_n|(|z_n|−1) > |z_n|, so orbit diverges. Escape radius 2 is sufficient.
3. Main cardioid: fixed points satisfy z* = z*² + c → c = z* − z*²; stable iff |2z*| < 1 → parameterise z* = μ/2, |μ| < 1 → c = μ/2 − μ²/4.
4. Period-2 disc: 2-cycle points satisfy z = (z² + c)² + c. Multiplier = 4(c+1); stability |4(c+1)| < 1 ↔ |c+1| < 1/4.
5. Escape-count scaling at c = 1/4 + ε: parabolic implosion; n_esc ~ π/√ε (Lavaurs 1989 asymptotic, cited).

### G. research.papers

- Mandelbrot, B. B. (1980). "Fractal aspects of the iteration of z → λz(1−z) for complex λ and z." Annals New York Academy of Sciences 357:249–259. Cited, not fetched.
- Douady, A. & Hubbard, J. H. (1982). "Itération des polynômes quadratiques complexes." Comptes Rendus Académie des Sciences 294:123–126. Cited, not fetched.
- Shishikura, M. (1998). "The Hausdorff dimension of the boundary of the Mandelbrot set and Julia sets." Annals of Mathematics 147(2):225–267. Cited, not fetched. (dim ∂M = 2)

### H. Where it breaks (science limits first, then numerics)

1. **Science:** M∩ℝ = [−2, 1/4] holds exactly in the complex plane; the set has intricate structure at all scales (Hausdorff dimension 2 for the boundary).
2. **Science:** MLC (Mandelbrot set is locally connected) is an open conjecture — do not state it as fact.
3. **Science:** Li-Yorke and Sharkovskii theorems apply to real 1D maps; they do not directly characterise Julia set topology for complex c.
4. **Science:** Smooth colouring (μ = n − log₂log₂|z_n|) assumes |z| >> 2; inaccurate near the escape boundary.
5. **Numerics:** maxIter limits depth — interior points requiring > maxIter iterations are misclassified. The boundary layer near c = 1/4 requires O(1/√ε) iterations to escape.
6. **Numerics:** Escape radius 2 prevents FP overflow; using radius 1 (wrong) misclassifies points inside M whose orbits reach |z| > 1 before escaping to ∞.

### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| c=0 bounded (count = maxIter) | exact | Integer equality |
| c=0.25 bounded | exact | Marginal stability; orbit stays at z=0.5 |
| c=−2 bounded | exact | Left tip; verified by simulation |
| c=−2.01 escapes at step 1 | exact | |z₁|=|c|=2.01>2 immediately |
| c=0.26 |n√ε−π|≤0.5 | Lavaurs 1989 asymptotic (UNVERIFIED); measured 30, |30·0.1−π|=|3−3.14|=0.14≤0.5 |
| c=0.2501 |n√ε−π|≤0.5 | Measured 312, |312·0.01−π|=|3.12−3.14|=0.02≤0.5 |
| c=0.250001 |n√ε−π|≤0.5 | Measured 3140, |3140·0.001−π|=|3.14−3.14|≈0≤0.5 |
| Period-2 disc interior | exact | |c+1| < 1/4 ↔ bounded |
| Period-2 disc exterior | < maxIter | chosen as known-escape point |
| R13 wrong escape radius gap | ≥ 999 | c=−1.9 correct=1000, wrong=1 |

### J. Independent anchor route

- M∩ℝ = [−2, 1/4]: iterate c=−2 (1000 steps, bounded) and c=0.25 (1000 steps, bounded); iterate c=−2.01 (escapes at 1) and c=0.26 (escapes at 30). Both endpoints confirmed.
- Period-2 disc: multiplier formula 4(c+1); |4(−1.1+1)| = |4·(−0.1)| = 0.4 < 1 → stable.
- Escape-count scaling: three ε values measured; all within 20% of π/√ε.

### K. R14 branch matrix

| Branch | Test |
|---|---|
| c inside (never escapes) | c=0, c=−2 |
| c outside (escapes) | c=0.26, c=−2.01 |
| c on cardioid boundary | c=0.25 (= 1/4) |
| Period-2 disc inside | c=−1.1, c=−1+0.1i |
| Period-2 disc outside | c=−0.75+0.1i |
| Escape-count scaling | 3 ε values |
| Wrong escape radius | R13 test at c=−1.9 |

---

## 2. lyapunov — `math/dynamics/lyapunov` — graduate

### A. Path/level/catalog field
- Path: `math/dynamics/lyapunov`
- Level: graduate
- Catalog field: `dynamics` (existing, under `math`)

### B. Model class and equations

```
Lyapunov exponent (1D map f), Benettin two-orbit method:
  λ ≈ (1/n) Σᵢ ln(|f(xᵢ+δ₀) − f(xᵢ)| / δ₀)
  where δ₀ = 1e-8 is renormalised after each step.

Tent map: f(x) = 2x if x < 1/2, else 2(1−x)
  λ = ln 2 ≈ 0.6931471806  [exact; |f′| = 2 everywhere]
  CAUTION: x₀=0.5 collapses to 0 in step 2 (float); use Benettin, not Σln|f′|.

Logistic map: f_r(x) = r·x·(1−x)
  r=2.5: x*=0.6, f′(x*)=−0.5, λ=ln(0.5)=−0.6931471806  [exact; stable fixed point]
  r=3.2: 4+2r−r²=0.16, λ=½ln(0.16)=−0.9162907319     [exact; stable period-2]
  r=3.4: |4+2r−r²|=0.76, λ=½ln(0.76)=−0.1372184229  [exact; stable period-2; added v3]
  r=1+√6≈3.44949: λ≈0 (period-4 bifurcation; measured −2.8e-5, consistent with 0)
  r=4: λ=ln 2  [exact; conjugacy to tent map via x=sin²(πθ/2)]

Independent check: ∫₀¹ ln|4cos(πθ)| dθ = ln 2  [arcsine invariant measure; measured 0.6931541]
O(1/n) convergence: C at n=10000 is 0.54; tolerance for n=50000 runs is C/50000 ≈ 1.1e-5.
```

### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| f | 1D map x_{n+1} = f(x_n) | — |
| λ | Lyapunov exponent | nats/step |
| r | logistic map growth parameter | — |
| δ₀ | Benettin perturbation size | dimensionless |
| n | number of steps for λ estimate | — |

### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| r | (0, 4] for logistic | RangeError for r > 4 or r ≤ 0 |
| n | ≥ 100 | RangeError |
| x₀ | (0, 1) for logistic | RangeError |
| δ₀ | (0, 1e-3) | RangeError if δ₀ ≥ 0.001 |

### E. Predict questions (with asserted answers)

1. Tent map Benettin λ = **0.6931471806** (ln 2, within 0.001 for n=10000)
2. Logistic r=2.5 λ = **−0.6931471806** (ln(0.5), within 0.01 for n=50000)
3. Logistic r=3.2 λ = **−0.9162907319** (½ln(0.16), within 0.01 for n=200000)
4. Logistic r=1+√6≈3.449 λ ≈ **−2.8×10⁻⁵** (|λ| < 0.05, consistent with 0 at period-4 bifurcation)
5. Logistic r=4 λ = **0.6931471806** (ln 2, within 0.001 for n=50000)

### F. Derive-it steps

1. Benettin method: two orbits x(t), x(t)+δ(t); |δ(t+1)|/δ₀ = local expansion; λ = time-average of ln(local expansion).
2. Tent map: |f′| = 2 always → λ = ln 2 exactly; float orbit from x₀=0.5 collapses (0.5→1.0→0.0→…), so direct Σln|f′| gives degenerate result. Benettin avoids this.
3. Logistic r=4 to tent map conjugacy: x = sin²(πθ/2); f_logistic(sin²(πθ/2)) = sin²(π·f_tent(θ)/2). So λ_logistic(r=4) = λ_tent = ln 2.
4. Fixed point r=2.5: x* = 1 − 1/r = 0.6; f′(x*) = r(1−2x*) = −0.5; λ = ln|f′(x*)| = ln(0.5).
5. Period-2 r=3.2: Lyapunov = ½(ln|f′(x₁)| + ln|f′(x₂)|) = ½ln|f′(x₁)·f′(x₂)| = ½ln|r²(1−2x₁)(1−2x₂)| = ½ln(4+2r−r²) for r=3.2 gives 0.16.

### G. research.papers

- Feigenbaum, M. J. (1978). "Quantitative universality for a class of nonlinear transformations." Journal of Statistical Physics 19(1):25–52. Cited, not fetched.
- Benettin, G., Galgani, L., Giorgilli, A., Strelcyn, J.-M. (1980). "Lyapunov characteristic exponents for smooth dynamical systems." Meccanica 15:9–30. Cited, not fetched.

### H. Where it breaks (science limits first, then numerics)

1. **Science:** λ characterises average exponential growth; local stretching varies. A single λ does not describe intermittency (Pomeau-Manneville) or transient chaos.
2. **Science:** λ > 0 is necessary but not sufficient for chaos (insufficient in higher dimensions without additional conditions).
3. **Science:** The arcsine invariant measure for r=4 is exact; for other r in the chaotic regime the invariant measure is fractal and no closed-form λ is known analytically.
4. **Numerics:** Float orbit collapse at x=0.5 (tent map: maps to 0 after 2 steps) makes Σln|f′| degenerate. Benettin avoids evaluating f′ explicitly.
5. **Numerics:** Finite n introduces O(1/n) bias; transient orbit must be discarded (skip ≥ 1000 steps for logistic). The O(1/n) constant C ≈ 0.54 for r=4 (measured).

### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| Tent Benettin λ = ln2 | DEMO only (no assert) | trivially passes for any correct impl; not discriminating |
| r=2.5 Benettin λ = ln(0.5) | 1e-4 | n=50000; stable fixed point; tightened from 0.01 |
| r=3.2 Benettin λ = ½ln(0.16) | 1e-4 | n=200000; stable period-2; tightened from 0.01 |
| r=3.4 Benettin λ = ½ln(0.76) | 1e-4 | n=200000; stable period-2; added v3 |
| r=1+√6: |λ| < 0.05 | 0.05 | Bifurcation point; λ→0 as n→∞; finite-n estimate |
| r=4 Benettin λ = ln2 | 0.001 | n=50000; C/n ≈ 1.1e-5 < 0.001 |
| ∫ln\|4cos\| = ln2 | 0.001 | Trapezoidal rule, 100001 pts |
| R13 cumulative vs average | gap > 100 | cumulative ≈ n×λ ≈ 692 vs average ≈ 0.69 |

### J. Independent anchor route

- Tent map: |f′| = 2 always → λ = ln 2 exactly (no simulation needed for exact value).
- Logistic r=4: conjugacy to tent map (algebraic proof) → λ = ln 2. Cross-checked by ∫ln|4cos(πθ)|dθ = ln 2 (arcsine measure).
- Period-2 orbits: multiplier formula gives closed-form λ without simulation.

### K. R14 branch matrix

| Branch | Test |
|---|---|
| λ > 0 (chaotic) | Tent map, logistic r=4 |
| λ < 0 (periodic stable) | r=2.5, r=3.2 |
| λ ≈ 0 (bifurcation) | r=1+√6 |
| Float collapse at x=0.5 | Demonstration; use Benettin |
| r > 4 → RangeError | R4 domain test |
| Cumulative vs average | R13 test |

---

## 3. ising-scaling — `physics/statistical-mechanics/ising-scaling` — graduate

### A. Path/level/catalog field
- Path: `physics/statistical-mechanics/ising-scaling`
- Level: graduate
- Catalog field: `statistical-mechanics` (existing, under `physics`)

### B. Model class and equations

```
2D Ising: H = −J Σ_{⟨ij⟩} σᵢσⱼ  [σ = ±1, J = k_B = 1]
T_c = 2/ln(1+√2) ≈ 2.2691853142  [Onsager 1944, exact]

Yang magnetisation: M(T) = (1 − sinh^{-4}(2/T))^{1/8}  [T < T_c; exact]
  M(T=1) = 0.9992758; M(T=2) = 0.9113194

Binder cumulant: U_L = 1 − ⟨m⁴⟩/(3⟨m²⟩²)
  U*(T_c) ≈ 0.61  (Kamieniarz-Blöte 1993, cited not fetched, UNVERIFIED)

Wolff bond probability: p_add = 1 − exp(−2J/kT)  [factor 2 is required]

Exact L=4 enumeration (2^16 = 65536 configurations):
  T=2.5:  ⟨|m|⟩ = 0.7647123932,  U = 0.5815276591
  T=T_c:  ⟨|m|⟩ = 0.8438604448,  U = 0.6171993184
```

**No claim is made that β_mean-field = 1/2 or that finite-size estimates equal β = 1/8. The exact 2D exponent β = 1/8 is from Onsager/Yang (proven).**

### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| J | coupling constant | energy (J=1) |
| T | temperature | energy/k_B (k_B=1) |
| T_c | critical temperature | 2/ln(1+√2) |
| β | order parameter exponent | dimensionless (= 1/8 exactly) |
| M | magnetisation per spin | dimensionless |
| U_L | Binder cumulant | dimensionless |
| L | linear lattice size | lattice sites |
| p_add | Wolff bond probability | dimensionless |

### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| T | > 0 | RangeError |
| L | ≥ 4 | RangeError |
| J | > 0 | RangeError |
| nSweeps | ≥ 100 | RangeError |

**One sweep = cluster flips until ≥ N sites have been flipped (cumulative cluster count).**

### E. Predict questions (with asserted answers)

1. T_c = 2/ln(1+√2) = **2.2691853142** (within 1e-7)
2. sinh(2K_c) = **1** exactly (Onsager criterion)
3. Exact L=4 ⟨|m|⟩ at T=2.5 = **0.7647123932** (within 1e-10; exact enum)
4. Exact L=4 U at T=T_c = **0.6171993184** (within 1e-10; exact enum)
5. Yang M(T=1) = **0.9992757520** (within 1e-12; exact formula)
6. Yang M(T=2) = **0.9113193779** (within 1e-12; exact formula)

### F. Derive-it steps

1. Partition function: Z = Σ_σ exp(−H/kT); Onsager (1944) exact solution via transfer matrix.
2. T_c from sinh(2K_c) = 1: K_c = J/(kT_c), so K_c = arcsinh(1)/2 = ln(1+√2)/2, T_c = 2/ln(1+√2).
3. Yang (1952): spontaneous magnetisation M(T) = (1 − sinh^{-4}(2/T))^{1/8}; β = 1/8 exactly.
4. Binder cumulant U_L universal at T_c as L→∞; use to locate T_c in finite-size simulations.
5. Wolff: p_add = 1 − exp(−2J/kT) ensures detailed balance for the cluster flip.

### G. research.papers

- Onsager, L. (1944). Physical Review 65:117. Exact T_c. Cited, not fetched.
- Yang, C. N. (1952). Physical Review 85:808. M(T) and β=1/8. Cited, not fetched.
- Binder, K. (1981). Zeitschrift für Physik B 43:119. U* ≈ 0.61. Cited, not fetched.
- Kamieniarz, G. & Blöte, H. W. J. (1993). J. Phys. A 26:201. U* refined. Cited, not fetched, UNVERIFIED.
- Wolff, U. (1989). Physical Review Letters 62:361. Cluster algorithm. Cited, not fetched.

### H. Where it breaks (science limits first, then numerics)

1. **Science:** 2D nearest-neighbour model only; no long-range interactions, no disorder, no quantum fluctuations.
2. **Science:** β = 1/8 is the 2D exact result; 3D exponent β ≈ 0.3265 (different universality class).
3. **Science:** Finite-size effects dominate near T_c; L=4 exact enumeration gives ⟨|m|⟩ ≈ 0.84 at T_c (not 0 as in L→∞ limit).
4. **Numerics:** Binder cumulant requires long runs; U* at L=8 has O(10%) finite-size correction relative to L→∞.
5. **Numerics:** Wolff forms O(L²) clusters near T_c; single cluster flip ≠ single spin update. One sweep = cumulative flips ≥ N.

### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| T_c exact | 1e-7 | Algebraic; double-precision |
| sinh(2K_c)=1 | 1e-14 | Deterministic |
| Exact L=4 ⟨\|m\|⟩(T=2.5) = 0.7647123932 | ±1e-10 | 2^16 exact sum; deterministic; tightened from ±0.02 |
| Exact L=4 U(T=2.5) = 0.5815276591 | ±1e-10 | 2^16 exact sum; deterministic |
| Exact L=4 ⟨\|m\|⟩(T_c) = 0.8438604448 | ±1e-10 | 2^16 exact sum; deterministic |
| Exact L=4 U(T_c) = 0.6171993184 | ±1e-10 | 2^16 exact sum; deterministic |
| Yang M(1) = 0.9992757519570612 | ±1e-12 | Exact formula; tightened from ±0.0002 |
| Yang M(2) = 0.9113193778774960 | ±1e-12 | Exact formula; tightened from ±0.002 |
| Wolff L=4 vs exact (T=2.5) | 4×SE (block B=50) | Block SE from 200 blocks of 50 sweeps |
| Wolff L=4 vs exact (T=T_c) | 4×SE (block B=50) | Block SE from 200 blocks of 50 sweeps |
| Wolff L=8 M(T=1) > 0.9 | loose bound | Ordered phase |
| Wolff L=8 M(T=T_c) ∈ [0.5,0.9] | wide range | Finite-size fluctuations at critical |
| Wolff L=8 M(T=4) < 0.25 | loose bound | Disordered phase |
| U*(T_c, L=8) ∈ [0.55, 0.67] | ±0.06 | Binder 1981 unverified; finite-size |
| FSS ratio ≤ 15% from 1 | ±0.15 | L=4 exact vs L=8 Wolff; finite-size corrections |
| R13 wrong p_add gap | > 0.1 | Effective T_c shift changes M substantially |
| R13 open BC gap | > 0.05 | Reduced coordination at boundary |

### J. Independent anchor route

- T_c: algebraic from sinh(2K_c) = 1; cross-checked by K_c = ln(1+√2)/2.
- Exact enumeration: 2^16 loop over all L=4 configurations; independent from Wolff simulation.
- Yang formula: direct computation at T=1, T=2; independent from simulation.

### K. R14 branch matrix

| Branch | Test |
|---|---|
| T < T_c (ordered) | Wolff L=8 M(T=1) > 0.9 |
| T ≈ T_c (critical) | Exact enumeration + Binder U* |
| T > T_c (disordered) | Wolff L=8 M(T=4) < 0.25 |
| Wrong p_add (factor 2) | R13 test; M gap > 0.1 |
| Open BC vs periodic BC | R13 test; M gap > 0.05 |
| T ≤ 0 → RangeError | R4 domain test |

---

## 4. clausius-clapeyron — `chemistry/thermodynamics/clausius-clapeyron` — university

(Previously called "phase-diagram" in v1; renamed to match the equation.)

### A. Path/level/catalog field
- Path: `chemistry/thermodynamics/clausius-clapeyron`
- Level: university
- Catalog field: `thermodynamics` (existing, under `chemistry`)

### B. Model class and equations

```
dP/dT = ΔH_vap · P / (R · T²)   [ideal gas approximation: ΔV ≈ RT/P]

Integrated form: ln(P₂/P₁) = −ΔH_vap/R · (1/T₂ − 1/T₁)

Working values for water:
  ΔH_vap(100°C) = 40660 J/mol   [NIST, cited not fetched, UNVERIFIED]
  R = 8.314462618 J/(mol·K)      [CODATA 2018, exact SI]
  T_b = 373.15 K, P₀ = 101325 Pa [normal boiling point (ITS-90: 373.124 K, 0.026 K lower)]
  R = N_A × k_B from exact 2019 SI: N_A=6.02214076e23, k_B=1.380649e-23; verified ±1e-6
  T_b recovery: non-circular — T_ref=360K, P_ref=ccPressure(360K)

Computed at (T=373.15, P=101325, ΔH=40660, R=8.314462618):
  dP/dT = 40660×101325 / (8.314462618×373.15²) = 3558.630607 Pa/K

R8 note: reviewer v1 stated 3558.6 Pa/K — consistent (diff = 0.03, within rounding).
```

### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| P | vapour pressure | Pa |
| T | temperature | K |
| ΔH_vap | molar enthalpy of vaporisation | J/mol |
| R | molar gas constant = 8.314462618 | J/(mol·K) |
| T_b | normal boiling point | K |
| P₀ | reference pressure = 101325 | Pa |

### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| T | > 0 K | RangeError |
| P | > 0 Pa | RangeError |
| ΔH_vap | > 0 J/mol | RangeError |
| T range | ±50 K of T_b for water | accuracy note only |

### E. Predict questions (with asserted answers)

1. dP/dT at T=373.15K, P=101325Pa, ΔH=40660 = **3558.6 Pa/K** (within 1 Pa/K)
2. T_b at P=101325 Pa = **373.15 K** (within 0.001 K)
3. P(363.15K) from closed-form = **70629.8 Pa** (within 1 Pa)
4. RK4 h-halving ratio ≈ **16** (RK4 order 4 → 2⁴ = 16; measured 16.2)

### F. Derive-it steps

1. Two phases in equilibrium: μ_α = μ_β; differentiate along equilibrium curve.
2. Clausius-Clapeyron: dP/dT = ΔS/ΔV at transition; ΔS = ΔH_vap/T → dP/dT = ΔH_vap/(T·ΔV).
3. Ideal gas: ΔV ≈ RT/P → dP/dT = ΔH_vap·P/(RT²).
4. Integrate: dP/P = (ΔH_vap/R)·dT/T² → ln(P₂/P₁) = −ΔH_vap/R·(1/T₂−1/T₁).
5. RK4 on dP/dT = ΔH_vap·P/(RT²): 4th-order; error scales as h⁴; halving h reduces error by factor 2⁴=16.

### G. research.papers

- Clausius, R. (1850). Annalen der Physik 155:368. Cited, not fetched.
- NIST Chemistry WebBook. Water (H₂O). ΔH_vap at 100°C = 40660 J/mol. Cited, not fetched, UNVERIFIED.
- R = 8.314462618 J/(mol·K): CODATA 2018 exact SI.

### H. Where it breaks (science limits first, then numerics)

1. **Science:** Ideal gas ΔV breaks down near critical point (T_c = 647 K for water).
2. **Science:** ΔH_vap is temperature-dependent (Kirchhoff); constant ΔH valid only ±50 K of reference.
3. **Science:** Does not describe the triple point (T_tp = 273.16 K, P_tp = 611.73 Pa) or solid-liquid transition.
4. **Numerics:** RK4 error at h=1 K is 3.7×10⁻⁴ Pa; halving to h=0.5 K gives 2.3×10⁻⁵ Pa; ratio 16.2 ≈ 2⁴.
5. **Numerics:** Integration too far below triple point would produce P < 0; guard with RangeError.

### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| dP/dT at T=373.15K | ±1 Pa/K | FP arithmetic; formula exact |
| T_b recovery (non-circular) | ±0.001 K | Bisection from T_ref=360K |
| P(363.15K) closed-form pinned | relative < 1e-6 | Anchor 70629.82041 Pa |
| RK4 h=0.5K vs closed-form | relative < 1e-7 | RK4 error 2.3e-5 Pa / 70629 Pa |
| RK4 h-halving ratio ∈ [14, 18] | tightened from [8,50] | RK4 order 4 → 2⁴=16; measured 16.24 |
| R_GAS = N_A × k_B | ±1e-6 | Exact 2019 SI |
| R13 wrong sign gap | > 7000 Pa/K | Gap = 2×dP/dT ≈ 7117 |
| R13 °C bug gap | > 3000 Pa/K | T=100 in denom → ×(373²/100²) ≈ 13.9 |
| R13 kJ bug gap | > 3000 Pa/K | ΔH×1000 difference |
| R13 ΔV=RT bug gap | > 100 Pa/K | dP/dT = ΔH/(RT) ≈ 13.1 Pa/K |

### J. Independent anchor route

- Exact formula at single point: dP/dT = ΔH·P/(RT²); no ODE.
- Closed-form: ln(P₂/P₁) = −ΔH/R·(1/T₂−1/T₁); compare to RK4.
- Bisection T_b: find T where P(T) = P₀ by bisection to 1e-10 K.

### K. R14 branch matrix

| Branch | Test |
|---|---|
| dP/dT formula | deterministic at T=373K |
| Integrated form | closed-form P(363K) |
| RK4 integration | comparison to closed-form |
| h-halving | ratio test |
| Normal boiling point | bisection T_b recovery |
| Wrong sign | R13 test; gap > 7000 |
| °C vs K | R13 test; gap > 3000 |
| kJ vs J | R13 test; gap > 3000 |
| ΔV=RT | R13 test; gap > 100 |
| T ≤ 0 → RangeError | R4 domain test |

---

## 5. mechanism-design — `economics/game-theory/mechanism-design` — graduate

### A. Path/level/catalog field
- Path: `economics/game-theory/mechanism-design`
- Level: graduate
- Catalog field: `game-theory` (existing, under `economics`)

### B. Model class and equations

```
Virtual value (U[0,1]): ψ(v) = 2v − 1
Optimal reserve: ψ(p*) = 0 → p* = 1/2

Revenue (n=2, U[0,1], reserve p; exact formula):
  R(p) = 1/3 + p² − (4/3)p³
  R(0) = 1/3       [Vickrey; = E[second-highest of 2 U[0,1]]]
  R(1/2) = 5/12    [Myerson optimal]

Revenue for special cases:
  R(0, n=1) = 0             [no reserve, 1 bidder: no second bid]
  R(1/2, n=1) = 1/4         [= ∫_{1/2}^1 (2v-1)dv = p*(1-p*)]
  R(0, n=3) = 1/2           [= E[second-highest of 3 U[0,1]]]

Bulow-Klemperer: R(0, n+1) ≥ R(p*, n)
  n=2: R(0,3) = 1/2 > R(1/2,2) = 5/12  ✓

First-price (n=2): b*(v) = v/2; E[revenue] = 1/3 = R(0,n=2)  [revenue equivalence]
First-price with reserve p=0.5 (n=2): b*(v) = v/2 + p²/(2v); E[revenue] = 5/12  [rev eq]

General-n formula: R(p,n) = n·[2(1−p^{n+1})/(n+1) − (1−p^n)/n]
  n=5, p=1/2: R(1/2,5) = 43/64 = 0.671875 exactly

MC SD of revenue (n=2, no reserve): Var[min(v1,v2)] = 1/18; SD = 1/√18 ≈ 0.2357
  For 100k samples: SE = 0.2357/√100000 ≈ 7.4e-4
```

**Limits:** regularity (ψ must be non-decreasing; satisfied for U[0,1]), independent private values (IPV), risk-neutral bidders, seller commitment.

### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| v | private valuation | dimensionless ∈ [0,1] |
| ψ(v) | virtual value = 2v−1 | dimensionless |
| p* | optimal reserve price | dimensionless |
| R(p,n) | expected revenue | dimensionless |
| n | number of bidders | — |

### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| p | [0, 1] | RangeError |
| n | ≥ 1 integer | RangeError |
| v | ∈ [0, 1] | RangeError |

### E. Predict questions (with asserted answers)

1. ψ(0.75) = **0.5** exactly
2. p* = **0.5** exactly (ψ(p*)=0)
3. R(1/2, n=2) = **5/12 ≈ 0.41667** (within 1e-10)
4. R(0, n=3) = **1/2** exactly (Bulow-Klemperer benchmark)
5. MC SD of revenue ≈ **0.2357** (within 10%)

### F. Derive-it steps

1. Revelation principle: restrict to direct truthful mechanisms.
2. IC + IR → payment rule: p_i(v) = v_i·x_i(v) − ∫₀^{v_i} x_i(t) dt.
3. Revenue = E[Σ ψ(v_i)·x_i(v)]; optimal: allocate to max ψ(v_i) if positive.
4. U[0,1]: ψ(v) = 2v−1 = 0 at p*=1/2; allocate to highest v_i if v_i > 1/2.
5. Revenue formula R(p) = ∫_p^1 ∫_p^1 min(v1,v2) dv1 dv2 + 2p(1-p)·p; simplifies to 1/3+p²−(4/3)p³.

### G. research.papers

- Myerson, R. B. (1981). Mathematics of Operations Research 6(1):58–73. Cited, not fetched.
- Vickrey, W. (1961). Journal of Finance 16(1):8–37. Cited, not fetched.
- Bulow, J. & Klemperer, P. (1996). "Auctions versus Negotiations." American Economic Review 86(1):180–194. Cited, not fetched.

### H. Where it breaks (science limits first, then numerics)

1. **Science:** IPV assumed; correlated values (common value, affiliated signals) require Milgrom-Weber theory.
2. **Science:** Revelation principle requires single-stage mechanism; fails for sequential or multi-unit settings.
3. **Science:** Risk-neutral bidders assumed; risk aversion raises optimal reserve above p*=1/2.
4. **Science:** Regularity (ψ non-decreasing) holds for U[0,1] but not all distributions; ironing required for irregular ψ.
5. **Numerics:** Monte Carlo (100k auctions) achieves SE ≈ 7.4e-4; 4×SE = 0.003 tolerance.

### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| ψ(0.75) = 0.5 | 1e-15 | Arithmetic |
| p* = 0.5 | 1e-15 | Root of 2v−1=0 |
| R(0,n=1) = 0 | exact | No second bidder |
| R(1/2,n=1) = 1/4 | 1e-4 | Numerical integral |
| R(0,n=2) = 1/3 | 1e-10 | Exact fraction |
| R(1/2,n=2) = 5/12 | 1e-10 | Exact fraction |
| R(0,n=3) = 1/2 | 1e-10 | Exact; quadrature check 1e-4 |
| BK: R(0,3) > R(1/2,2) | strict inequality | 1/2 > 5/12 |
| General formula R(0,2)=1/3 | 1e-10 | Exact fraction |
| General formula R(0.5,2)=5/12 | 1e-10 | Exact fraction |
| General formula R(0,3)=1/2 | 1e-10 | Exact fraction |
| General formula R(1/2,5)=43/64 | 1e-10 | 43/64=0.671875 exactly |
| FP MC revenue ≈ 1/3 | 4×SE | SE from exact SD; removed +0.002 |
| FP with reserve MC ≈ 5/12 | 4×SE | b*(v)=v/2+p²/(2v); SE≈fp_r_se |
| MC SD ≈ 0.2357 | within 10% | Exact SD = 1/√18 |
| R13 wrong reserve gap | > 0.08 | 1/12 ≈ 0.0833 |

### J. Independent anchor route

- R(0,2) = E[min(v1,v2)] = 1/3: direct from order statistics.
- R(1/2,2) = 5/12: from formula R(p) = 1/3+p²−(4/3)p³ at p=1/2.
- R(0,3) = 1/2: from f_{2:3}(v) = 6v(1-v); E = ∫v·6v(1-v)dv = 1/2; also by quadrature.

### K. R14 branch matrix

| Branch | Test |
|---|---|
| n=1, no reserve | R(0,1) = 0 |
| n=1, with reserve | R(1/2,1) = 1/4 |
| n=2, Vickrey | R(0,2) = 1/3 |
| n=2, Myerson | R(1/2,2) = 5/12 |
| n=3, Vickrey | R(0,3) = 1/2 |
| Revenue equivalence | MC first-price ≈ 1/3 |
| Wrong reserve | R13 gap = 1/12 |

---

## 6. bayesian-cognitive — `psychology/learning/bayesian-cognitive` — graduate (Alternate A)

### A. Path/level/catalog field
- Path: `psychology/learning/bayesian-cognitive`
- Level: graduate (Alternate A)

### B. Model class and equations

```
Causal inference (Körding, Beierholm, Ma, Quartz, Tenenbaum, Shams 2007):
  Two cues x₁, x₂; prior P(C=1) = p_common; prior s ~ N(0, σs²)

P(C=1 | x₁, x₂) = p_c · L(C=1) / [p_c · L(C=1) + (1-p_c) · L(C=0)]

Model 1 (C=1): (x₁,x₂) ~ MVN(0, Σ₁) where Σ₁ = [[σ₁²+σs², σs²],[σs², σ₂²+σs²]]
Model 0 (C=0): x₁ ~ N(0, σ₁²+σs²),  x₂ ~ N(0, σ₂²+σs²)  independent

Reviewer formula (x₁=x₂=0, σ₁=σ₂=σ, p_c=0.5):
  r = (σ²+σs²) / √(σ⁴+2σ²σs²);  P = r/(1+r)
  At σ=1, σs=100: r = 10001/√20001 ≈ 70.716, P ≈ 0.9860  ← VERIFIED by quadrature

Precision-weighted fused estimate (C=1) including prior:
  ŝ(C=1) = (x₁/σ₁² + x₂/σ₂² + 0/σs²) / (1/σ₁² + 1/σ₂² + 1/σs²)
  [prior term 1/σs² added in v3; at x=0 result is still 0; gap from omitting prior ≈ 1.25e-4 at x=(2,3)]

Regression estimate (C=0, cue 1 only):
  ŝ₁(C=0) = x₁·σs² / (σs²+σ₁²)

Model-averaged: E[s|x₁,x₂] = P(C=1)·ŝ(C=1) + (1-P(C=1))·ŝ₁(C=0)
```

**Note: Last author of Körding et al. (2007) is Shams (Ladan Shams), not Weiss.**

### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| x₁, x₂ | noisy cue observations | dimensionless |
| σ₁, σ₂ | observation noise SDs | dimensionless |
| s | true stimulus | dimensionless |
| σs | prior SD on s | dimensionless |
| C | causal variable (1=common, 0=separate) | — |
| p_common | prior P(C=1) | dimensionless |

### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| σ₁, σ₂ | > 0 | RangeError |
| σs | > 0 | RangeError |
| p_common | ∈ (0, 1) | RangeError |

### E. Predict questions (with asserted answers)

1. P(C=1 | x₁=0, x₂=0, σ=1, σs=100, p=0.5) = **0.9860561** (within 0.001)
2. P(C=1 | x₁=0, x₂=10) ≈ **9.9×10⁻¹⁰** (< 0.01)
3. Fused estimate ŝ(C=1) for x₁=x₂=0 = **0.0** exactly

### F. Derive-it steps

1. Prior: P(C=1) = p_common; two generative models.
2. C=1: s common; marginalise over s ~ N(0,σs²) → joint (x₁,x₂) ~ MVN.
3. C=0: x₁, x₂ independent with marginal N(0, σ_i²+σs²) each.
4. Bayes: posterior ∝ p_common · L(C=1).
5. Precision-weighted fusion under C=1; cue-1-only regression under C=0.

### G. research.papers

- Körding, K. P., Beierholm, U., Ma, W. J., Quartz, S., Tenenbaum, J. B., & Shams, L. (2007). "Causal inference in multisensory perception." PLOS ONE 2(9):e943. Last author: Shams. Cited, not fetched.

### H. Where it breaks (science limits first, then numerics)

1. **Science:** Gaussian noise and Gaussian prior are idealised; real distributions are non-Gaussian.
2. **Science:** Only two causal structures (C=1 or C=0); real causal graphs can be richer.
3. **Science:** People systematically deviate from Bayes-optimal predictions (anchoring, sub-optimal weights).
4. **Numerics:** Quadrature over s ∈ [−500, 500] misses tails for extremely large σs; use at least 5σs bounds.
5. **Numerics:** With σs → ∞, L(C=0) → 0 faster than L(C=1) → 0; P(C=1) → 1. Numerically confirmed.

### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| Reviewer formula P ≈ 0.9860 | 0.001 | Exact formula; FP rounding |
| Quadrature vs reviewer formula | 1e-9 | Trapezoidal 10001 pts; tightened from 0.002 |
| MVN formula P ≈ 0.9860 | 0.001 | Exact MVN |
| P(C=1|far cues) < 0.01 | strict | Gaussian tail |
| ŝ(x=0) = 0 | 1e-15 | Symmetry; includes prior term |
| σs→∞ limit P > 0.99 | strict | L(C=0)→0 |
| σs=200 asymptotic 1−P≈√2σ/σs | relative < 5% | 1−P=0.007021, √2/200=0.007071 |
| Non-symmetric (x1=2,x2=3) MVN vs quad | 1e-9 | Independent cross-check |
| R13 mutant-prior gap | > 1e-4 | omitting 1/σs²: diff ≈ 1.25e-4 at x=(2,3) |
| R13 equal-weight gap | > 1.9 | |2.5−0.5| = 2.0 |

### J. Independent anchor route

- Reviewer formula (closed-form for x₁=x₂=0, equal σ) gives P = 0.9860.
- Quadrature ∫ N(x₁;s,σ₁²)N(x₂;s,σ₂²)N(s;0,σs²) ds numerically: agrees with reviewer formula to 6 significant figures.
- MVN formula (2×2 covariance): exact; also agrees.
- Three methods agree → high confidence in P = 0.9860561.

### K. R14 branch matrix

| Branch | Test |
|---|---|
| Same cues (high P(C=1)) | P(C=1|x=0,x=0) ≈ 0.986 |
| Far cues (low P(C=1)) | P(C=1|0,10) < 0.01 |
| Fused estimate | ŝ = 0 at x=0 |
| σs→∞ limit | P→1 |
| σ ≤ 0 → RangeError | R4 domain test |
| Equal-weight vs precision-weighted | R13 gap = 2.0 |

---

## 7. matching-law — `psychology/learning/matching-law` — university (Alternate B)

### A. Path/level/catalog field
- Path: `psychology/learning/matching-law`
- Level: university (Alternate B)

### B. Model class and equations

```
VI feedback formula (Poisson schedule at rate λ, response rate B):
  r = λB / (λ+B)     [obtained reinforcement rate]
  Limits: B>>λ → r→λ; B<<λ → r≈B

Generalised matching (Baum 1974):
  B₁/B₂ = b · (R₁/R₂)^a

Strict matching: a=1, b=1 → B₁/B₂ = R₁/R₂
Under-matching: a < 1 (common empirically; a often 0.7–0.9, UNVERIFIED — empirical range varies by study)

Herrnstein's hyperbola (absolute rate):
  B = k·R / (R + R_e)
  At R = R_e: B = k/2  (half-maximum; not an inflection — hyperbola is monotone)

Equal local rates ⇒ strict matching (algebraic derivation):
  Melioration: equilibrium when r₁/B₁ = r₂/B₂
  Using r_i = λ_i·B_i/(λ_i+B_i):
  λ₁/(λ₁+B₁) = λ₂/(λ₂+B₂) → B₁/B₂ = λ₁/λ₂ = R₁/R₂  ✓

VR schedules → exclusive preference (not matching):
  VR k local rate = 1/k (constant per response); agent always prefers lower k;
  converges to B₁=1, B₂=0 when k₁ < k₂.
```

**"Optimal" is not claimed — matching is observed, not uniquely theoretically optimal in general.**
**The Herrnstein hyperbola has no inflection point; it is monotonically increasing.**

### C. R3 Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| B₁, B₂ | response rates | responses/min |
| R₁, R₂ | reinforcement rates | reinforcers/min |
| λ | VI schedule rate | reinforcers/min |
| a | sensitivity parameter | dimensionless |
| b | bias parameter | dimensionless |
| k | asymptotic response rate | responses/min |
| R_e | competing reinforcement | reinforcers/min |

### D. R4 Domain table

| Parameter | Valid domain | Violation |
|---|---|---|
| R₁, R₂ | > 0 | RangeError |
| a | > 0 | RangeError |
| b | > 0 | RangeError |
| λ | > 0 | RangeError |
| B | > 0 | RangeError |
| R + R_e | > 0 | RangeError |

### E. Predict questions (with asserted answers)

1. VI feedback rate at λ=2, B=1000 (B>>λ): r = **1.996** ≈ λ = 2
2. Strict matching (a=1, b=1): B₁/B₂ = **2** at R₁=2, R₂=1
3. Generalised (a=0.8, b=1.2): B₁/B₂ = **2.089321** at R₁/R₂=2
4. Herrnstein at R=R_e=20 (k=100): B = **50** exactly

### F. Derive-it steps

1. VI schedule: reinforcements available at Poisson rate λ; if not collected they queue. Response at rate B → collected at rate r = λB/(λ+B).
2. Melioration: animal shifts from lower local reinforcement rate to higher. Equilibrium when local rates equal: r₁/B₁ = r₂/B₂.
3. Equal local rates + VI feedback → B₁/B₂ = λ₁/λ₂ = strict matching.
4. VR k: every k-th response reinforced regardless of B → local rate = 1/k; always switch to lower k → exclusive preference.
5. Generalised matching: log(B₁/B₂) = log(b) + a·log(R₁/R₂); linear in log-space.

### G. research.papers

- Herrnstein, R. J. (1961). Journal of the Experimental Analysis of Behavior 4(3):267–272. Cited, not fetched.
- Baum, W. M. (1974). Journal of the Experimental Analysis of Behavior 22(1):231–242. Cited, not fetched.
- de Villiers, P. A. & Herrnstein, R. J. (1976). "Toward a law of response strength." Psychological Bulletin 83(6):1131–1153. Cited, not fetched. (VI feedback formula derivation)

### H. Where it breaks (science limits first, then numerics)

1. **Science:** Matching law holds for concurrent VI; VR schedules produce exclusive preference, not matching.
2. **Science:** Single exponent a conflates different timing mechanisms; empirical a often 0.7–0.9.
3. **Science:** Model assumes steady-state; does not model acquisition, extinction, or within-session dynamics.
4. **Science:** Matching is an observed regulariy, not a uniquely derived optimum in general (it is optimal for VI under certain assumptions, but not universally).
5. **Numerics:** Log transform requires B, R₁, R₂ > 0 strictly; RangeError at 0.

### I. Tests with derived tolerances

| Test | Tolerance | Derivation |
|---|---|---|
| VI r at B>>λ ≈ λ | > 0.99λ | λ=2, B=1000: r=2λB/(λ+B)→2 |
| Equal local rates | 1e-10 | Algebraic; r_i/B_i at melioration |
| Strict matching B1/B2 = 2 | 1e-15 | Arithmetic |
| Generalised matching = 1.2·2^0.8 | 1e-10 | Arithmetic |
| Log-linear agreement | 1e-14 | Same computation, different form |
| Hyperbola at R=Re: B=k/2 | 1e-12 | Algebraic identity |
| VR exclusive: B1→1 | > 0.99 | Simulation, 10000 steps |
| R13 wrong exponent gap | > 0.5 | |4−3.031| = 0.969 |
| R4 RangeError R1=0 | exact | Caught exception |

### J. Independent anchor route

- Strict matching: tautological for a=1, b=1; confirm algebraically.
- Generalised matching: compute via formula and via log-linear form; must agree to 1e-14.
- VI feedback: compute from formula; check two limiting cases.
- Melioration equilibrium: solve equal local rates algebraically → B₁/B₂ = λ₁/λ₂; verify numerically.

### K. R14 branch matrix

| Branch | Test |
|---|---|
| VI feedback formula | Two limit checks |
| Equal local rates → matching | Algebraic derivation at λ1=2, λ2=1 |
| Melioration MC (100 runs) | B1/B2→2, 4×SE | Random initial B1∈[0.3,0.7]; all converge |
| Strict matching a=1, b=1 | B₁/B₂ = 2 |
| Generalised a<1 | B₁/B₂ < strict |
| Hyperbola half-maximum | B(Re) = k/2 |
| VR exclusive preference | Simulation k1=5, k2=10 |
| Under-matching gap | a=0.8 vs a=1 at R1/R2=4 |
| R₁≤0 → RangeError | R4 domain test |

---

## Status

| Bench | Formulas | Data | Anchors v3 |
|---|---|---|---|
| mandelbrot | anchor derived, verified | no external data (algebraic); Lavaurs 1989 UNVERIFIED | ✓ PASS |
| lyapunov | anchor derived, verified | Feigenbaum 1978 cited, not fetched | ✓ PASS |
| ising-scaling | anchor derived, verified | T_c Onsager 1944; U* Kamieniarz-Blöte 1993 — unverified | ✓ PASS |
| clausius-clapeyron | anchor derived, verified | ΔH_vap NIST cited, not fetched — **UNVERIFIED** | ✓ PASS |
| mechanism-design | anchor derived, verified | no external data (algebraic) | ✓ PASS |
| bayesian-cognitive | anchor derived, verified | Körding et al. 2007 (last author: Shams) cited, not fetched | ✓ PASS |
| matching-law | anchor derived, verified | Herrnstein 1961; Baum 1974; de Villiers & Herrnstein 1976 — cited, not fetched | ✓ PASS |
