# Phase 7 plan

**Date drafted:** 2026-10-15
**Carries forward:** 493 tests pass (phases 1–6 + phase-6c).
**Tag at start:** `phase-6c`

---

## Pre-plan anchor computations (R1)

All numerical checks were computed independently before writing this plan.
Results are printed beside each expected value in the anchor tables below.

---

## Shared infrastructure

### New catalog fields

| Subject | Field id | Label | Benches |
|---|---|---|---|
| Physics | `waves` | Waves & Optics | wave-interference, standing-waves |
| Neuroscience | `synaptic` | Synaptic Transmission | synapse-kinetics |
| Economics | `game-theory` | Game Theory | nash-equilibria |
| Math | `linear-algebra` | Linear Algebra | eigenvectors |

Psychology → `learning` already exists (rescorla-wagner); prisoner-dilemma joins it.
Math → `probability` already exists (central-limit, signal-detection, bayes); information-theory joins it.

### LinAlg.js — new infrastructure module (ships first, before eigenvectors)

**File:** `js/core/LinAlg.js`
**Reason:** Required by eigenvectors (Phase 7), markov-chains (Phase 8), hebbian-learning (Phase 12).

#### API

| Export | Signature | Description |
|---|---|---|
| `matMul(A, B)` | `number[][] × number[][] → number[][]` | Matrix–matrix product |
| `matVec(A, v)` | `number[][] × number[] → number[]` | Matrix–vector product |
| `norm(v)` | `number[] → number` | Euclidean norm |
| `dot(u, v)` | `number[] × number[] → number` | Dot product |
| `powerIteration(A, opts)` | `{tol=1e-10, maxIter=1000, v0?}` → `{lambda, vector, iters}` | Dominant eigenvalue + eigenvector |
| `jacobiEigen(A)` | `number[][] → {values: number[], vectors: number[][]}` | All eigenvalues of symmetric matrix via Jacobi rotations |

`jacobiEigen` requires A symmetric. Throws `RangeError` if not.

#### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| `[[2,1],[1,2]]` eigenvalues | λ₁=3, λ₂=1 | char. poly. (2−λ)²−1=0 → λ=3,1 | `LinAlg: jacobiEigen [[2,1],[1,2]] → λ=3,1` |
| Eigenvectors of `[[2,1],[1,2]]` | [1,1]/√2 and [1,-1]/√2 | A·[1,1]=3·[1,1]; A·[1,-1]=1·[1,-1] | `LinAlg: eigenvectors orthonormal; first=[1,1]/√2` |
| A = Q·D·Q^T reconstruction | ‖A − Q·D·Q^T‖_F < 1e-10 | Exact for 2×2 symmetric | `LinAlg: jacobiEigen reconstruction ±1e-10` |
| Power iteration convergence rate | residual after n iters ≈ (1/3)^n | λ₂/λ₁=1/3; angle v₀ to e₁ = 45° → δ ≈ (1/3)^n/√2 | `LinAlg: power iteration rate (1/3)^n` |
| 2-state Markov spectral gap | gap = p+q = 0.7 | λ₂ = 1−p−q = 0.3; gap = 1−0.3 = 0.7 | `LinAlg: spectral gap 2-state chain p=0.3, q=0.4` |
| Symmetric check | RangeError for asymmetric A | — | `LinAlg: jacobiEigen throws for asymmetric input` |
| Identity eigenvalues | 1, 1 | trivial | `LinAlg: identity matrix eigenvalues = [1,1]` |
| matMul associativity | (AB)v = A(Bv) | — | `LinAlg: matMul associative ±1e-12` |

**Test file:** `tests/math/linalg.test.js`
**Status:** anchor derived, test planned

---

## Bench 1 — `physics/waves/wave-interference`

**Path:** `js/benches/physics/waves/wave-interference/`
**Level:** intro

### Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| λ | wavelength | m |
| d | slit separation | m |
| L | screen distance | m |
| θ | diffraction angle | rad |
| Δy | fringe spacing | m |
| y_m | position of m-th bright fringe | m |
| I(θ) | intensity | relative |

### Parameter domain

- λ ∈ [400, 700] nm (visible light)
- d ∈ [0.1, 2] mm (slit separation)
- L ∈ [0.5, 5] m (screen distance)
- Small-angle approximation valid: sinθ ≈ θ ≈ y/L for y ≪ L

**Boundary tests:**
- d → 0: Δy → ∞ (fringes disappear; show "slit too narrow" guard)
- λ = 400 nm (violet) vs λ = 700 nm (red): Δy_red/Δy_violet = 700/400 = 1.75

### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| Fringe spacing Δy = λL/d | λ=500nm, L=1m, d=1mm → Δy=0.5mm | 500e-9·1/1e-3 = 5e-4 m ✓ | `wave-interference: Δy = λL/d at λ=500nm` |
| First dark fringe: d·sinθ = λ/2 | sinθ = λ/(2d) = 0.25e-3 at λ=500nm, d=1mm | 500e-9/(2·1e-3) = 2.5e-4 ✓ | `wave-interference: first dark fringe d·sinθ=λ/2` |
| Bright/dark alternation | I(θ_dark)=0; I(θ_bright)=I₀ | cos²(πd·sinθ/λ) at dark: cos²(π/2)=0; at bright: cos²(π)=... hmm, let me check: at bright fringe m, d·sinθ=mλ → πd·sinθ/λ = mπ → cos²(mπ)=1 ✓; at dark m+½, cos²(m+½)π=0 ✓ | `wave-interference: I=0 at dark fringe, I=I₀ at bright` |
| Fringe ratio red/violet | Δy_red/Δy_violet = 700/400 = 1.75 ±1e-10 | algebraic ✓ | `wave-interference: Δy ∝ λ (ratio 700/400=1.75)` |
| d·sinθ boundary domain | d→0 guard | Δy→∞; model should not divide by zero | `wave-interference: d=0 guard (finite or special)` |

**Source status:** Young (1801), *Phil. Trans. R. Soc.* 92:12 — anchor derived, test planned; formula derivation algebraic; no empirical constants.

### View

Two-panel:
- Left: screen intensity pattern (y vs I(y)), fringes labelled m=0,±1,±2
- Right: wavefront diagram (two slits, path-difference lines, screen)
- Highlight: path difference Δ = d·y/L animated as slider moves

### Predict questions

1. Double the slit separation d — what happens to fringe spacing Δy?
2. Red light (700 nm) or violet (400 nm): which has wider fringes?
3. What would the pattern look like with only one slit?

### Derive-it steps

1. Path difference from two slits to screen point y: Δ = d·y/L (small angle)
2. Constructive: Δ = mλ → y_m = mλL/d (bright fringes)
3. Destructive: Δ = (m+½)λ → dark fringes
4. Intensity: I = I₀·cos²(πΔ/λ) = I₀·cos²(πdy/(λL))

### research.papers

- Young, T. (1802). The Bakerian lecture. On the theory of light and colours. *Philosophical Transactions of the Royal Society*, 92, 12–48. (double-slit experiment)

### Where it breaks

- Assumes coherent, monochromatic point sources; incoherent light (sun, bulbs) does not produce fringes.
- Neglects single-slit diffraction envelope (slit width a ≠ 0).
- Valid only for L ≫ d (far-field / Fraunhofer diffraction).

---

## Bench 2 — `physics/waves/standing-waves`

**Path:** `js/benches/physics/waves/standing-waves/`
**Level:** intro

### Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| L | string/tube length | m |
| v | wave speed | m/s |
| f_n | n-th harmonic frequency | Hz |
| λ_n | n-th harmonic wavelength | m |
| n | harmonic number | dimensionless (integer) |

### Parameter domain

- L ∈ [0.1, 5] m
- v ∈ [10, 500] m/s (string tension adjustable; pipe uses air v=343 m/s fixed)
- n ∈ {1, 2, 3, 4, 5}
- Mode: string (fixed-fixed) or open pipe or closed pipe

**Boundary tests:**
- n=1: fundamental; f_1 = v/(2L)
- n→∞: f_n → ∞; show only first 5 harmonics

### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| Harmonic ratio f_2/f_1 = 2 | exact integer ratio | algebraic: 2·v/(2L) / v/(2L) = 2 ✓ | `standing-waves: f_2/f_1 = 2 exactly` |
| Harmonic ratio f_3/f_1 = 3 | exact | algebraic ✓ | `standing-waves: f_n/f_1 = n exactly` |
| f_1 at L=1m, v=343 m/s | 171.5 Hz | 343/(2·1) = 171.5 ✓ | `standing-waves: f_1 at L=1m, v=343 m/s` |
| Closed pipe: odd harmonics only | f_1, f_3, f_5, ... (no even) | f_n = n·v/(4L), n=1,3,5 | `standing-waves: closed pipe f_3/f_1 = 3, no f_2` |
| Node positions at x = mL/n | n=2: nodes at x=0, L/2, L | algebraic ✓ | `standing-waves: nodes at x=mL/n` |

**Source status:** algebraic; anchor derived, test planned. No empirical constants.

### View

- Standing wave shape y(x,t) = sin(nπx/L)·cos(2πf_n·t), animated
- Harmonic selector (buttons 1–5) updates shape and frequency
- Frequency readout and λ_n display
- Mode: fixed-fixed string vs open vs closed pipe (changes harmonic series)

### Predict questions

1. Double the string length — what happens to f_1?
2. Which pipe (open or closed) can produce f_2?
3. A guitar string plays A=440 Hz fundamental. What is the frequency of its 3rd harmonic?

### Derive-it steps

1. Boundary conditions for fixed-fixed string: y(0)=y(L)=0 → λ_n = 2L/n
2. f_n = v/λ_n = n·v/(2L)
3. Closed pipe (closed at x=0, open at x=L): y(0)=0, dy/dx(L)=0 → λ_n = 4L/(2n−1)

### research.papers

- Mersenne, M. (1636). *Harmonie universelle*. Cramoisy. (first systematic harmonic series measurement)

### Where it breaks

- Ideal 1D waves; real strings have stiffness (inharmonicity).
- Damping not modelled; real waves decay.
- Wave speed v assumed constant (non-dispersive); real strings are slightly dispersive.

---

## Bench 3 — `neuroscience/synaptic/synapse-kinetics`

**Path:** `js/benches/neuroscience/synaptic/synapse-kinetics/`
**Level:** intro

### Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| τ | synaptic time constant (decay) | ms |
| τ_r | rise time constant | ms |
| A | peak conductance amplitude | nS (or dimensionless) |
| h(t) | alpha-function EPSC/EPSP | same as A |
| t_peak | time of peak | ms |

### Parameter domain

- τ ∈ [1, 50] ms (AMPA ≈ 2 ms; GABA ≈ 10 ms; NMDA ≈ 100 ms)
- A > 0
- t ≥ 0

**Boundary tests:**
- t → 0: h → 0 (causality)
- t → ∞: h → 0 (exponential decay)

### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| Alpha function peak at t = τ | dh/dt = 0 at t = τ (algebraic) | d/dt[(t/τ)e^{-t/τ}] = (1/τ)e^{-t/τ}(1−t/τ); = 0 → t=τ ✓ | `synapse: alpha function peak at t=τ` |
| h(τ)/h(2τ) ratio | (τ/τ)e^{-1}/[(2τ/τ)e^{-2}] = e^{-1}/(2e^{-2}) = e/2 ≈ 1.359 | e/2 ✓ | `synapse: h(τ)/h(2τ) = e/2 ±1e-10` |
| h(0) = 0 | causality: no current before stimulus | (0/τ)e^0 = 0 ✓ | `synapse: h(0) = 0 exactly` |
| Integral ∫₀^∞ h(t) dt = τ·A | (1/τ)∫₀^∞ t·e^{-t/τ} dt = τ | substitution u=t/τ: ∫₀^∞ u·e^{-u}·τ du = τ·Γ(2) = τ ✓ | `synapse: integral of h = τ·A` |
| h(t) > 0 for all t > 0 | positive for all t > 0 | (t/τ)e^{-t/τ}: t>0, τ>0 → positive ✓ | `synapse: h(t) > 0 for t > 0` |

**Note on alpha function definition used:** `h(t) = A·(t/τ)·e^{-t/τ}` (peak = A·e^{-1} at t=τ).
Some references use the normalised form `h(t) = A·(t/τ)·e^{1−t/τ}` (peak = A at t=τ). State which form is used.

**Source status:** algebraic derivation; anchor derived, test planned. τ values are illustrative; AMPA/GABA/NMDA labels cited from Kandel *et al.* (2013) but not fetched.

### View

- EPSC waveform h(t); τ slider; vertical marker at t=τ (peak)
- Readout: t_peak (= τ exactly), h(t_peak), decay 63% by t=2τ
- Option: double exponential (rise τ_r + decay τ_d) for a more realistic EPSP

### Predict questions

1. An AMPA synapse has τ=2 ms. When does its current peak?
2. NMDA synapses have τ≈100 ms, AMPA ≈ 2 ms. Which integrates over more time?
3. If τ doubles, does the peak conductance increase or decrease?

### Derive-it steps

1. Synaptic current idealized as alpha function: h(t) = (t/τ)·e^{-t/τ} (peaks at t=τ)
2. dh/dt = (1/τ)[e^{-t/τ} − (t/τ)e^{-t/τ}] = (1/τ)e^{-t/τ}(1 − t/τ) = 0 at t=τ
3. h(τ) = (1)·e^{-1} = e^{-1} (unnormalized)

### research.papers

- Rall, W. (1967). Distinguishing theoretical synaptic potentials computed for different soma-dendritic distributions of synaptic input. *Journal of Neurophysiology*, 30(5), 1138–1168. (alpha function origin)

### Where it breaks

- Single exponential alpha function: too symmetric for real AMPA synapses (fast rise, slow decay).
- No neurotransmitter depletion or desensitisation.
- No voltage dependence (NMDA Mg²⁺ block not modelled).

---

## Bench 4 — `math/linear-algebra/eigenvectors`

**Path:** `js/benches/math/linear-algebra/eigenvectors/`
**Level:** university
**Uses:** `LinAlg.js`

### Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| A | n×n real symmetric matrix | dimensionless |
| λ_i | i-th eigenvalue | same as A |
| v_i | i-th eigenvector | unit vector |
| r_n | power iteration residual after n steps | — |

### Parameter domain

- A must be real symmetric (Jacobi solver)
- n=2 or 3 (bench uses n=2 interactive matrix)
- Entries: adjustable in bench; preset is [[2,1],[1,2]]

**Boundary tests:**
- Identity: both eigenvalues = 1 (no unique eigenvectors)
- Diagonal: eigenvalues = diagonal entries exactly
- Near-degenerate: λ₁≈λ₂ → power iteration slows (rate → (λ₂/λ₁)^n → 1)

### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| `[[2,1],[1,2]]` eigenvalues | λ₁=3, λ₂=1 | (2−λ)²−1=0 → λ=3,1 ✓ | `eigenvectors: [[2,1],[1,2]] → λ=3,1 ±1e-10` |
| `[[2,1],[1,2]]` eigenvectors | [1,1]/√2 (λ=3) and [1,-1]/√2 (λ=1) | A·[1,1]=3·[1,1] ✓ | `eigenvectors: first eigenvector = [1,1]/√2 ±1e-10` |
| Reconstruction A = Q·D·Q^T | ‖A − Q·D·Q^T‖_F < 1e-10 | Jacobi exact for 2×2 symmetric | `eigenvectors: reconstruction ‖A−QDQᵀ‖_F < 1e-10` |
| Power iteration convergence | residual after 30 iters < 1e-10 | rate (1/3)^n; 30 iters: (1/3)^30 ≈ 2e-15 | `eigenvectors: power iteration residual < 1e-10 after 30 iters` |
| Power iteration rate | log(residual)/n slope ≈ ln(1/3) | rate = λ₂/λ₁ = 1/3; ln(1/3)≈−1.099 | `eigenvectors: power iteration rate = ln(1/3) ±0.05` |
| Diagonal [[3,0],[0,1]] | λ=3,1; v=[1,0],[0,1] | trivial ✓ | `eigenvectors: diagonal matrix` |
| Orthonormality | v₁·v₂ = 0; ‖v₁‖=‖v₂‖=1 | Jacobi guarantees this ✓ | `eigenvectors: eigenvectors orthonormal ±1e-10` |

**Source status:** algebraic; anchor derived, test planned.

### View

- Interactive 2×2 symmetric matrix (4 entries, constrained a_{12}=a_{21})
- Eigenvector display: two arrows on unit circle showing [v₁, v₂]
- Eigenvalue readout
- Power iteration animation: show convergence of iterated vector
- 2D unit circle with eigenvector directions

### Predict questions

1. For the identity matrix, why do power iterations not converge?
2. If λ₁=10 and λ₂=9, how many iterations does it take to achieve 1e-4 accuracy?
3. What is the geometric meaning of eigenvalues for a rotation matrix?

### Derive-it steps

1. Av = λv by definition (no new direction under linear transformation A)
2. Char. poly.: det(A−λI)=0 → polynomial in λ
3. Power iteration: A^n v / ‖A^n v‖ → v₁ at rate (λ₂/λ₁)^n

### research.papers

- Jacobi, C.G.J. (1846). Über ein leichtes Verfahren die in der Theorie der Säcularstörungen vorkommenden Gleichungen numerisch aufzulösen. *Journal für die reine und angewandte Mathematik*, 30, 51–94. (Jacobi rotation method)

### Where it breaks

- Power iteration converges to dominant eigenvector only; fails for degenerate eigenvalues.
- Jacobi method efficient for dense symmetric matrices; not scalable to large sparse matrices.
- No generalized eigenvalue problem (Av = λBv) or complex eigenvalues.

---

## Bench 5 — `economics/game-theory/nash-equilibria`

**Path:** `js/benches/economics/game-theory/nash-equilibria/`
**Level:** university

### Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| p | probability Row plays action 1 | [0,1] |
| q | probability Col plays action 1 | [0,1] |
| u_R(p,q) | Row's expected payoff | dimensionless |
| u_C(p,q) | Col's expected payoff | dimensionless |
| (p*,q*) | mixed Nash equilibrium strategy | — |

### Presets

Two games: **Matching Pennies** (zero-sum) and **Battle of Sexes** (coordination).

| Game | Row payoff matrix | NE |
|---|---|---|
| Matching Pennies | [[1,−1],[−1,1]] | (p*=½, q*=½); expected payoff = 0 |
| Battle of Sexes | Row: [[2,0],[0,1]], Col: [[1,0],[0,2]] | Pure: (Opera,Opera), (Football,Football); Mixed: (p*=2/3, q*=1/3) |

### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| Matching Pennies NE at (½,½) | p*=q*=½ | Indifference: 1·½+(−1)·½=0; (−1)·½+1·½=0 ✓ | `nash: matching-pennies NE at p=0.5, q=0.5` |
| Matching Pennies expected payoff at NE | 0 | u_R(½,½) = 1·¼ + (−1)·¼ + (−1)·¼ + 1·¼ = 0 ✓ | `nash: matching-pennies payoff at NE = 0` |
| Battle of Sexes: 3 NE total | 2 pure + 1 mixed | (Opera,Opera), (Football,Football) are pure NE; mixed NE exists | `nash: battle-of-sexes has 2 pure NE` |
| Mixed NE: Row plays Opera with p=2/3 | p*=2/3 | Col indifference: p·1+(1−p)·0 = p·0+(1−p)·2 → p=2/3 ✓ | `nash: battle-of-sexes mixed NE p=2/3 ±1e-10` |
| Mixed NE: Col plays Opera with q=1/3 | q*=1/3 | Row indifference: q·2+(1−q)·0 = q·0+(1−q)·1 → q=1/3 ✓ | `nash: battle-of-sexes mixed NE q=1/3 ±1e-10` |
| NE definition check | no player benefits from unilateral deviation | verify u_R(p*,q*) ≥ u_R(p,q*) for all p | `nash: no profitable unilateral deviation at NE` |

**Source status:** Nash (1950), *PNAS* 36:48 — cited, not fetched. Formulas algebraic; anchor derived, test planned.

### View

- 2×2 payoff matrix with editable entries
- Best-response diagram: BR_Row(q) and BR_Col(p) plotted in (p,q) space
- Nash equilibria shown as intersections of best-response curves
- Readout: NE coordinates and expected payoffs

### Predict questions

1. In Matching Pennies, can you win more than 0 in expectation against a rational opponent?
2. In Battle of Sexes, if both players play the mixed NE, what is each player's expected payoff?
3. Why does the mixed NE leave each player indifferent between their pure strategies?

### Derive-it steps

1. Nash equilibrium: no player gains by deviating unilaterally
2. In a 2×2 game, mixed NE exists when neither pure NE is symmetric (by Nash 1950 theorem)
3. Row indifferent iff Col's mixed strategy equalizes Row's payoffs: find q such that u_R(pure1, q) = u_R(pure2, q)

### research.papers

- Nash, J.F. (1950). Equilibrium points in n-person games. *Proceedings of the National Academy of Sciences*, 36(1), 48–49. https://doi.org/10.1073/pnas.36.1.48

### Where it breaks

- Assumes rationality and common knowledge of rationality.
- Multiple NE (Battle of Sexes): no general rule for which one players coordinate on.
- Mixed NE requires genuinely random mixing; real players may not.

---

## Bench 6 — `psychology/learning/prisoner-dilemma`

**Path:** `js/benches/psychology/learning/prisoner-dilemma/`
**Level:** intro

### Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| T | temptation payoff | dimensionless |
| R | reward for mutual cooperation | dimensionless |
| P | punishment (mutual defection) | dimensionless |
| S | sucker's payoff | dimensionless |
| δ | discount factor | [0,1) |
| δ* | cooperation threshold (grim trigger) | [0,1) |

**Constraint (PD ordering):** T > R > P > S and 2R > T + S (social optimum at (C,C))

Default: T=5, R=3, P=1, S=0.

### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| Single-shot NE = (D,D) | D strictly dominates C for each player | T>R (C→D when partner cooperates) and P>S (C→D when partner defects) ✓ | `pd: single-shot NE is (D,D)` |
| Cooperation threshold δ* = (T−R)/(T−P) | at T=5, R=3, P=1: δ*=0.5 | (5−3)/(5−1) = 2/4 = 0.5 ✓ | `pd: cooperation threshold = (T−R)/(T−P) = 0.5 at T=5,R=3,P=1` |
| Social optimum at (C,C) > (D,D) | 2R > 2P (both cooperate beats both defect) | 2·3=6 > 2·1=2 ✓ | `pd: (C,C) payoff > (D,D) payoff` |
| δ* threshold algebraic derivation | δ* = (T−R)/(T−P) | cooperate: R/(1−δ); defect once + P forever: T+δP/(1−δ); equate: R=T(1−δ)+δP → δ*(T−P)=T−R ✓ | (derive-it verification, not a separate test) |
| Grim trigger: cooperation for δ > δ* | cooperate iff δ ≥ 0.5 | δ=0.6 > 0.5: simulate 100 rounds, no defection; δ=0.4 < 0.5: defect from start | `pd: grim trigger cooperates at δ=0.6, defects at δ=0.4` |
| Threshold monotone in T | δ*(T) increases with T | d/dT[(T−R)/(T−P)] = (−R+P)/(T−P)² = (P−R)/(T−P)²; P<R → positive... actually (P−R)<0 but (T-P)²>0 → dδ*/dT = (P−R)/(T−P)² < 0 (since P<R). Wait: let me recalculate. δ* = (T−R)/(T−P). dδ*/dT = [(T−P)·1 − (T−R)·1]/(T−P)² = (R−P)/(T−P)² > 0 since R>P. So δ* INCREASES with T. ✓ | `pd: cooperation threshold increases with T` |

**Source status:** δ* formula algebraic; cited, not fetched (Axelrod 1984 *The Evolution of Cooperation*). Threshold derivation exact.

### View

- 2×2 payoff matrix with T, R, P, S sliders
- δ slider with threshold δ* marked
- Iterated game simulation: 20 rounds, both players using grim trigger at given δ
- Readout: cooperation/defection pattern, total payoffs

### Predict questions

1. If temptation T increases, does cooperation become easier or harder?
2. Why can't rational players cooperate in the single-shot game?
3. In repeated games, what is the role of δ (discount factor) intuitively?

### Derive-it steps

1. Single-shot: D dominates C (T>R and P>S) → (D,D) is NE
2. Repeated with grim trigger: cooperate forever (R·Σδ^t = R/(1−δ)) vs defect once (T + P·Σδ^t = T + δP/(1−δ))
3. Prefer cooperation: R/(1−δ) ≥ T + δP/(1−δ) → R ≥ T − δ(T−P) → δ ≥ (T−R)/(T−P)

### research.papers

- Tucker, A.W. (1950). A two-person dilemma. (Unpublished lecture notes, Stanford University; first formal statement of the PD)
- Axelrod, R. (1984). *The Evolution of Cooperation*. Basic Books. (iterated prisoner's dilemma; cooperation threshold — cited, not fetched)

### Where it breaks

- Grim trigger requires infinite memory; real agents use finite-horizon strategies.
- Cooperation fragile: one mistaken defection triggers permanent punishment (no forgiveness).
- "Folk theorem" shows many payoff profiles are supportable, not just cooperation; the bench shows only one strategy.

---

## Bench 7 — `math/probability/bayes`

**Path:** `js/benches/math/probability/bayes/`
**Level:** intro

### Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| θ | unknown probability (bias of coin, disease prevalence, etc.) | [0,1] |
| α, β | Beta prior parameters | > 0 |
| k | observed successes (heads, positive tests) | integer ≥ 0 |
| n | total trials | integer ≥ 0 |
| P(θ\|k,n) | posterior density | — |
| E[θ\|k,n] | posterior mean | [0,1] |

### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| Conjugate update: posterior = Beta(α+k, β+n−k) | exact | Bayesian conjugate pair: Beta prior × Binomial likelihood → Beta posterior | `bayes: posterior = Beta(α+k, β+n−k) ±1e-10` |
| Posterior mean = (α+k)/(α+β+n) | exact | E[Beta(a,b)] = a/(a+b); a=α+k, b=β+n−k | `bayes: posterior mean = (α+k)/(α+β+n) ±1e-10` |
| Uniform prior (α=β=1): posterior mean = (k+1)/(n+2) | Laplace smoothing | α=β=1: (1+k)/(2+n) ✓ | `bayes: uniform prior → Laplace rule (k+1)/(n+2) ±1e-10` |
| Posterior mean → k/n as n→∞ | data dominates prior | α/(α+β+n) → 0 as n→∞; posterior mean → k/n ✓ | `bayes: large-n posterior mean converges to MLE k/n` |
| Posterior var = (α+k)(β+n−k) / [(α+β+n)²(α+β+n+1)] | exact Beta variance formula | algebraic ✓ | `bayes: posterior variance formula ±1e-10` |
| k=0 (all failures): mean → 0 as n→∞ | with α=1, β=1: mean = 1/(n+2) → 0 | 1/(n+2) ✓ | `bayes: k=0 posterior mean = 1/(n+2) → 0` |

**Source status:** algebraic; all formulas exact conjugate update. No empirical constants.

### View

- θ axis [0,1] with prior (dashed) and posterior (solid) Beta densities
- Interactive sliders: α, β (prior), n trials, k successes
- Readout: prior mean, posterior mean, 95% credible interval [θ_lo, θ_hi]
- Coin-flip animation: show n flips with k heads driving the update

### Predict questions

1. You flip 10 coins and get 7 heads. Using a uniform prior, what is your posterior estimate of the bias?
2. With a very strong prior (α=β=100), can 10 flips move the posterior much?
3. What is the posterior if you observe k=n (all successes)?

### Derive-it steps

1. Bayes' theorem: P(θ|data) ∝ P(data|θ)·P(θ)
2. Binomial likelihood: P(k heads|θ,n) = C(n,k)·θ^k·(1−θ)^{n−k}
3. Beta(α,β) prior: p(θ) ∝ θ^{α−1}·(1−θ)^{β−1}
4. Product: ∝ θ^{α+k−1}·(1−θ)^{β+n−k−1} = Beta(α+k, β+n−k)

### research.papers

- Bayes, T. (1763). An essay towards solving a problem in the doctrine of chances. *Philosophical Transactions of the Royal Society*, 53, 370–418. (Bayes' theorem — posthumous; no DOI)
- Laplace, P.-S. (1812). *Théorie analytique des probabilités*. Courcier. (Laplace's rule of succession — no DOI)

### Where it breaks

- Beta-Binomial model only; real problems often have non-conjugate priors.
- Single parameter θ; multivariate Bayesian inference requires MCMC.
- Assumes i.i.d. Bernoulli trials; sequential dependencies not modelled.

---

## Bench 8 — `math/probability/information-theory`

**Path:** `js/benches/math/probability/information-theory/`
**Level:** university

### Symbol table

| Symbol | Meaning | Unit |
|---|---|---|
| H(X) | Shannon entropy | bits (log₂) or nats (ln) |
| p_i | probability of event i | [0,1], Σ=1 |
| n | alphabet size | integer ≥ 1 |
| B | channel bandwidth | Hz |
| SNR | signal-to-noise ratio (linear, not dB) | dimensionless |
| C | Shannon channel capacity | bits/s |
| D_KL(P‖Q) | Kullback–Leibler divergence | bits |
| I(X;Y) | mutual information | bits |

### Anchor → test table

| Anchor | Expected | R1 computed (independent) | Test name |
|---|---|---|---|
| H_max = log₂(n) for uniform distribution | for n=4: H=2 bits | −Σ(1/4)·log₂(1/4) = −4·(1/4)·(−2) = 2 ✓ | `info: uniform entropy H_max = log₂(n)` |
| H = 0 for deterministic (one p_i = 1) | 0 bits | −1·log₂(1) = 0 ✓ | `info: deterministic entropy = 0` |
| H = 1 bit for fair coin (p=0.5) | 1 bit | −0.5·log₂(0.5)−0.5·log₂(0.5) = 1 ✓ | `info: fair coin entropy = 1 bit ±1e-10` |
| Shannon-Hartley: C = B·log₂(1+SNR) | SNR=3, B=1 Hz: C=2 bits/s | log₂(4) = 2 ✓ | `info: Shannon-Hartley C = B·log₂(1+3) = 2 ±1e-10` |
| SNR=0: C = 0 | no capacity at zero SNR | log₂(1) = 0 ✓ | `info: C = 0 at SNR = 0` |
| D_KL(P‖P) = 0 | zero divergence for identical distributions | Σp·log(p/p) = Σp·0 = 0 ✓ | `info: KL(P‖P) = 0 ±1e-15` |
| D_KL ≥ 0 (Gibbs inequality) | non-negative by Jensen's inequality | verified numerically for 1000 random distributions | `info: KL divergence ≥ 0 (100 random pairs)` |
| Binary entropy symmetry H₂(p) = H₂(1−p) | −p·log₂p−(1−p)·log₂(1−p) is symmetric | p→(1−p) leaves expression unchanged ✓ | `info: binary entropy symmetric ±1e-15` |

**Source status:** Shannon (1948) — cited, not fetched. Formulas exact and algebraic.

**Note on logarithm base:** All entropy values in bits (log₂). KL divergence also in bits.
`0·log₂(0)` defined as 0 (limit); guard against `p=0` in sum.

### View

- Left panel: probability histogram (editable, sums to 1) with H(X) readout
- Right panel: capacity C vs SNR plot; B slider
- Readout: H, H_max, KL divergence from uniform

### Predict questions

1. A fair 6-sided die: what is its entropy in bits? (log₂6 ≈ 2.58)
2. A channel with SNR=63: what is C/B (spectral efficiency)?
3. Can you find a distribution with H > log₂(n) for a given n?

### Derive-it steps

1. Self-information: I(x) = −log₂ p(x) (surprise for event x)
2. Entropy: H(X) = E[I(X)] = −Σ p_i · log₂(p_i)
3. Maximum entropy at uniform: Lagrange multiplier → p_i = 1/n; H_max = log₂(n)
4. Shannon-Hartley: capacity C of AWGN channel with bandwidth B and SNR = B·log₂(1+SNR)

### research.papers

- Shannon, C.E. (1948). A mathematical theory of communication. *Bell System Technical Journal*, 27(3), 379–423. https://doi.org/10.1002/j.1538-7305.1948.tb01338.x (entropy, channel capacity — cited, not fetched)
- Kullback, S. & Leibler, R.A. (1951). On information and sufficiency. *Annals of Mathematical Statistics*, 22(1), 79–86. (KL divergence)

### Where it breaks

- Discrete entropy only; differential entropy for continuous r.v. can be negative.
- Shannon-Hartley assumes AWGN (white Gaussian noise) and linear channel.
- No account of error correction or coding efficiency (channel coding theorem gap).

---

## Implementation order

1. **[infra]** `LinAlg.js` — ships before eigenvectors; one commit with all tests
2. `wave-interference` — algebraic, no dependencies
3. `standing-waves` — algebraic, no dependencies
4. `synapse-kinetics` — algebraic
5. `eigenvectors` — uses LinAlg.js
6. `nash-equilibria` — algebraic
7. `prisoner-dilemma` — algebraic
8. `bayes` — algebraic (Beta distribution; no external libraries)
9. `information-theory` — algebraic (guard p=0 in entropy sum)

One commit per item. `npm test` green before every commit.

---

## Key reuse

| Need | File |
|---|---|
| Seeded RNG | `js/core/Random.js` — `new Random(seed)`, `.next()` |
| Root-finding | `js/core/RootFinding.js` — `brent()` for mixed NE |
| Axes plotting | `js/core/Axes.js` — `polyline()`, `grid()`, `label()` |
| Two-panel view | `js/benches/psychology/psychophysics/signal-detection/SignalDetectionView.js` |
| Prior/posterior curves | Signal detection beta-normal parallel |
| Bench layout | `js/ui/BenchLayout.js` |
| Economics bench shape | `js/benches/economics/game-theory/tax/TaxBench.js` (payoff matrices) |

---

## After all Phase 7 items

- Update `docs/ROADMAP.md` (8 benches + 1 infra ticked ✓; status → "checked by independent test")
- Update `README.md` (8 new simulation rows)
- `npm test` green — target ≥ 493 + ~55 new tests, 0 fail
- Create `docs/reviews/phase-7.md`
- Tag `phase-7`
