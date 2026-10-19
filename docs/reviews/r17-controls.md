# R17 Control-Effect Check

Generated: 2026-10-19
Benches tested: 96
Total controls checked: 424
Failures (unexplained inert): 0

## Validity notes (phase-12e)
- changed_readout excludes the control's own output label
- changed_canvas checked after 2 settled RAFs (waitRafs 3)
- Button groups: aria-pressed is diagnostic only, not a success criterion
- Inventory completeness checked for each bench

## Inventory completeness
| bench | expected | found | match |
|---|---|---|---|
| particle-in-box | 2 | 2 | yes |
| pendulum | 5 | 4 | NO |
| oscillators | 4 | 4 | yes |
| orbits | 3 | 3 | yes |
| special-relativity | 3 | 3 | yes |
| quarks | 10 | 10 | yes |
| rc-circuit | 5 | 5 | yes |
| lc-oscillator | 5 | 5 | yes |
| wave-interference | 3 | 3 | yes |
| standing-waves | 6 | 5 | NO |
| carnot | 2 | 2 | yes |
| ideal-gas | 1 | 1 | yes |
| maxwell-boltzmann | 7 | 7 | yes |
| van-der-waals | 1 | 1 | yes |
| entropy-mixing | 1 | 1 | yes |
| ising | 3 | 3 | yes |
| ising-scaling | 2 | 2 | yes |
| radioactive-decay | 9 | 9 | yes |
| titration | 7 | 7 | yes |
| buffers | 7 | 7 | yes |
| orbitals | 6 | 6 | yes |
| periodic-table | 5 | 5 | yes |
| spectra | 13 | 13 | yes |
| equilibrium | 9 | 8 | NO |
| gibbs | 5 | 5 | yes |
| hess | 2 | 2 | yes |
| clausius-clapeyron | 2 | 2 | yes |
| rate-laws | 6 | 6 | yes |
| mechanisms | 5 | 5 | yes |
| nernst-cell | 2 | 2 | yes |
| butler-volmer | 3 | 3 | yes |
| vsepr | 12 | 12 | yes |
| langmuir | 2 | 2 | yes |
| central-dogma | 9 | 8 | NO |
| genetic-code | 12 | 12 | yes |
| pcr | 4 | 4 | yes |
| lac-operon | 3 | 2 | NO |
| enzyme-kinetics | 13 | 13 | yes |
| hill-binding | 6 | 6 | yes |
| mwc-allosteric | 3 | 3 | yes |
| competitive-exclusion | 4 | 4 | yes |
| logistic | 4 | 4 | yes |
| predator-prey | 5 | 4 | NO |
| sir | 4 | 3 | NO |
| age-structure | 2 | 2 | yes |
| drift | 7 | 6 | NO |
| mendel | 8 | 8 | yes |
| hardy-weinberg | 12 | 9 | NO |
| linkage | 2 | 2 | yes |
| neutral-theory | 2 | 2 | yes |
| coalescence | 3 | 3 | yes |
| selection | 3 | 3 | yes |
| pharmacokinetics | 5 | 5 | yes |
| synapse-kinetics | 2 | 2 | yes |
| stdp | 3 | 3 | yes |
| neuron | 7 | 6 | NO |
| goldman | 6 | 6 | yes |
| integrate-and-fire | 3 | 3 | yes |
| cable-equation | 2 | 2 | yes |
| hopfield | 3 | 3 | yes |
| population-coding | 2 | 2 | yes |
| wilson-cowan | 4 | 4 | yes |
| eigenvectors | 4 | 4 | yes |
| phase-plane | 5 | 5 | yes |
| ode-explorer | 9 | 9 | yes |
| logistic-map | 2 | 2 | yes |
| mandelbrot | 4 | 4 | yes |
| lyapunov | 2 | 2 | yes |
| markov-chains | 2 | 2 | yes |
| central-limit | 8 | 8 | yes |
| bayes | 4 | 4 | yes |
| information-theory | 5 | 5 | yes |
| random-walk | 2 | 2 | yes |
| fourier | 6 | 5 | NO |
| graph-theory | 3 | 3 | yes |
| compound-growth | 9 | 9 | yes |
| solow | 3 | 3 | yes |
| network-effects | 3 | 3 | yes |
| supply-demand | 4 | 4 | yes |
| options-pricing | 5 | 5 | yes |
| nash-equilibria | 4 | 4 | yes |
| auctions | 2 | 2 | yes |
| mechanism-design | 2 | 2 | yes |
| voting-systems | 5 | 5 | yes |
| tax | 3 | 3 | yes |
| inequality | 4 | 4 | yes |
| signal-detection | 2 | 2 | yes |
| weber-fechner | 7 | 7 | yes |
| drift-diffusion | 4 | 4 | yes |
| perceptron | 1 | 1 | yes |
| prisoner-dilemma | 3 | 3 | yes |
| rescorla-wagner | 9 | 9 | yes |
| opinion-dynamics | 1 | 1 | yes |
| reinforcement-learning | 4 | 4 | yes |
| bayesian-cognitive | 3 | 3 | yes |
| matching-law | 2 | 2 | yes |

## Control results
| bench | control | type | changed_readout | changed_canvas | status |
|---|---|---|---|---|---|
| particle-in-box | n | range | yes | yes | ok |
| particle-in-box | L (nm) | range | yes | yes | ok |
| pendulum | Release angle | range | yes | yes | ok |
| pendulum | Rod length | range | yes | yes | ok |
| pendulum | Friction γ | range | yes | yes | ok |
| pendulum | Restart | button | yes | yes | ok |
| oscillators | ω₀ (rad/s) | range | yes | yes | ok |
| oscillators | γ (s⁻¹) | range | yes | yes | ok |
| oscillators | F₀ (m/s²) | range | yes | yes | ok |
| oscillators | ω (rad/s) | range | yes | yes | ok |
| orbits | a (AU) | range | yes | no | ok |
| orbits | e | range | yes | yes | ok |
| orbits | Orbits | range | no | yes | ok |
| special-relativity | velocity β = v/c | range | yes | yes | ok |
| special-relativity | object β_u (addition) | range | yes | no | ok |
| special-relativity | frame β_v (addition) | range | yes | no | ok |
| quarks | 3 quarks | button | yes | yes | ok |
| quarks | Quark + antiquark | button | yes | yes | ok |
| quarks | u  +2/3 | button | no | yes | ok |
| quarks | d  −1/3 | button | no | yes | ok |
| quarks | s  −1/3 | button | no | yes | ok |
| quarks | ū  −2/3 | button | yes | yes | ok |
| quarks | d̄  +1/3 | button | no | yes | ok |
| quarks | s̄  +1/3 | button | no | yes | ok |
| quarks | Clear | button | yes | yes | ok |
| quarks | Load proton | button | yes | yes | ok |
| rc-circuit | R (Ω) | range | yes | yes | ok |
| rc-circuit | C (μF) | range | yes | yes | ok |
| rc-circuit | V₀ (V) | range | yes | yes | ok |
| rc-circuit | Charging | button | no | yes | ok |
| rc-circuit | Discharging | button | no | yes | ok |
| lc-oscillator | R (Ω) | range | yes | yes | ok |
| lc-oscillator | L (mH) | range | yes | yes | ok |
| lc-oscillator | C (μF) | range | yes | yes | ok |
| lc-oscillator | Step response | button | yes | no | ok |
| lc-oscillator | Frequency response | button | yes | no | ok |
| wave-interference | Wavelength λ (nm) | range | yes | yes | ok |
| wave-interference | Slit separation d (mm) | range | yes | yes | ok |
| wave-interference | Screen distance L (m) | range | yes | yes | ok |
| standing-waves | Harmonic n | range | yes | yes | ok |
| standing-waves | Length L (m) | range | yes | yes | ok |
| standing-waves | String | button | no | yes | ok |
| standing-waves | Open pipe | button | no | yes | ok |
| standing-waves | Closed pipe | button | yes | yes | ok |
| carnot | T_h (K) | range | yes | yes | ok |
| carnot | T_c (K) | range | yes | yes | ok |
| ideal-gas | Temperature T | range | yes | yes | ok |
| maxwell-boltzmann | Temperature T | range | yes | no | ok |
| maxwell-boltzmann | He | button | yes | no | ok |
| maxwell-boltzmann | N₂ | button | yes | no | ok |
| maxwell-boltzmann | O₂ | button | yes | no | ok |
| maxwell-boltzmann | Ar | button | yes | no | ok |
| maxwell-boltzmann | CO₂ | button | yes | no | ok |
| maxwell-boltzmann | Compare with T/2 | button | no | yes | ok |
| van-der-waals | T_r = T/T_c | range | yes | no | ok |
| entropy-mixing | x₁ (mol fraction A) | range | no | yes | ok |
| ising | Temperature T | range | yes | yes | ok |
| ising | Ordered | button | yes | yes | ok |
| ising | Random | button | yes | yes | ok |
| ising-scaling | T | range | yes | yes | ok |
| ising-scaling | L | range | yes | yes | ok |
| radioactive-decay | N₀ (initial atoms) | range | yes | yes | ok |
| radioactive-decay | t max (half-lives) | range | no | yes | ok |
| radioactive-decay | ¹⁴C | button | yes | no | ok |
| radioactive-decay | ²³⁸U | button | yes | no | ok |
| radioactive-decay | ¹³¹I | button | yes | yes | ok |
| radioactive-decay | ²²⁶Ra | button | yes | no | ok |
| radioactive-decay | Continuous | button | yes | yes | ok |
| radioactive-decay | Stochastic | button | yes | yes | ok |
| radioactive-decay | Reset walk | button | yes | yes | ok |
| titration | [Acid] | range | no | yes | ok |
| titration | [Base] | range | no | yes | ok |
| titration | Va (acid vol.) | range | no | yes | ok |
| titration | Strong | button | no | yes | ok |
| titration | Acetic | button | no | yes | ok |
| titration | Ammonium | button | no | yes | ok |
| titration | Carbonic | button | no | yes | ok |
| buffers | Concentration C (mol/L) | range | yes | yes | ok |
| buffers | Cursor pH | range | yes | no | ok |
| buffers | Acetic acid | button | yes | yes | ok |
| buffers | Phosphoric acid | button | yes | yes | ok |
| buffers | Carbonic acid | button | yes | yes | ok |
| buffers | Citric acid | button | yes | yes | ok |
| buffers | Ammonium | button | yes | yes | ok |
| orbitals | 1 | button | no | yes | ok |
| orbitals | 2 | button | no | yes | ok |
| orbitals | 3 | button | no | yes | ok |
| orbitals | 4 | button | no | yes | ok |
| orbitals | 0 | button | no | no | inert-excepted |
| orbitals | 0 | button | no | no | inert-excepted |
| periodic-table | Electronegativity | button | no | yes | ok |
| periodic-table | vdW radius | button | no | yes | ok |
| periodic-table | Ionization E | button | no | yes | ok |
| periodic-table | Table | button | no | yes | ok |
| periodic-table | Trend | button | no | yes | ok |
| spectra | H | button | no | yes | ok |
| spectra | D | button | no | yes | ok |
| spectra | Vacuum | button | no | yes | ok |
| spectra | Air | button | no | yes | ok |
| spectra | Lyman | button | yes | no | ok |
| spectra | Balmer | button | yes | no | ok |
| spectra | Paschen | button | yes | no | ok |
| spectra | Brackett | button | yes | no | ok |
| spectra | 3 | button | no | no | inert-excepted |
| spectra | 4 | button | no | no | inert-excepted |
| spectra | 5 | button | no | no | inert-excepted |
| spectra | 6 | button | yes | no | ok |
| spectra | 7 | button | yes | no | ok |
| equilibrium | Temperature | range | yes | yes | ok |
| equilibrium | Barrier height Ea | range | yes | yes | ok |
| equilibrium | Reaction energy ΔH | range | yes | yes | ok |
| equilibrium | Playback speed | range | yes | yes | ok |
| equilibrium | Restart | button | no | yes | ok |
| equilibrium | Catalyst off | button | yes | yes | ok |
| equilibrium | Add A (+0.5 M) | button | yes | yes | ok |
| equilibrium | Remove all C | button | yes | yes | ok |
| gibbs | ΔH | range | yes | no | ok |
| gibbs | ΔS | range | yes | yes | ok |
| gibbs | T cursor | range | yes | no | ok |
| gibbs | Ice fusion | button | yes | yes | ok |
| gibbs | Custom | button | yes | no | ok |
| hess | Methane combustion | button | yes | yes | ok |
| hess | Ethanol combustion | button | yes | yes | ok |
| clausius-clapeyron | DH (J/mol) | range | yes | yes | ok |
| clausius-clapeyron | T (K) | range | yes | yes | ok |
| rate-laws | [A]₀ | range | yes | yes | ok |
| rate-laws | k | range | yes | yes | ok |
| rate-laws | t max | range | no | yes | ok |
| rate-laws | 0th | button | yes | yes | ok |
| rate-laws | 1st | button | yes | yes | ok |
| rate-laws | 2nd | button | yes | yes | ok |
| mechanisms | k₁ | range | yes | yes | ok |
| mechanisms | k₂ | range | yes | yes | ok |
| mechanisms | [A]₀ | range | yes | yes | ok |
| mechanisms | t max | range | no | yes | ok |
| mechanisms | Show SSA for [B] | button | no | yes | ok |
| nernst-cell | T (K) | range | yes | yes | ok |
| nernst-cell | log₁₀(Q) | range | yes | yes | ok |
| butler-volmer | α | range | yes | yes | ok |
| butler-volmer | T (K) | range | yes | yes | ok |
| butler-volmer | η_max (V) | range | no | yes | ok |
| vsepr | AX2 | button | yes | yes | ok |
| vsepr | AX3 | button | yes | yes | ok |
| vsepr | AX2E | button | yes | yes | ok |
| vsepr | AX4 | button | yes | yes | ok |
| vsepr | AX3E | button | yes | yes | ok |
| vsepr | AX2E2 | button | yes | yes | ok |
| vsepr | AX5 | button | yes | yes | ok |
| vsepr | AX4E | button | yes | yes | ok |
| vsepr | AX3E2 | button | yes | yes | ok |
| vsepr | AX6 | button | yes | yes | ok |
| vsepr | AX5E | button | yes | yes | ok |
| vsepr | AX4E2 | button | yes | yes | ok |
| langmuir | Equilibrium constant K | range | yes | yes | ok |
| langmuir | Pressure cursor | range | yes | yes | ok |
| central-dogma | Mutation position | range | no | yes | ok |
| central-dogma | Apply mutation | button | no | yes | ok |
| central-dogma | β-globin | button | no | yes | ok |
| central-dogma | Sickle-cell | button | no | yes | ok |
| central-dogma | GFP | button | no | yes | ok |
| central-dogma | Substitution | button | no | yes | ok |
| central-dogma | Insertion | button | no | yes | ok |
| central-dogma | Deletion | button | no | yes | ok |
| genetic-code | U | button | yes | yes | ok |
| genetic-code | C | button | yes | yes | ok |
| genetic-code | A | button | yes | yes | ok |
| genetic-code | G | button | yes | yes | ok |
| genetic-code | U | button | yes | yes | ok |
| genetic-code | C | button | yes | yes | ok |
| genetic-code | A | button | yes | yes | ok |
| genetic-code | G | button | yes | yes | ok |
| genetic-code | U | button | yes | yes | ok |
| genetic-code | C | button | yes | yes | ok |
| genetic-code | A | button | yes | yes | ok |
| genetic-code | G | button | yes | yes | ok |
| pcr | Initial copies N₀ | range | yes | yes | ok |
| pcr | Efficiency E | range | yes | yes | ok |
| pcr | Cycles | range | no | yes | ok |
| pcr | Threshold | range | yes | yes | ok |
| lac-operon | Lactose | range | yes | yes | ok |
| lac-operon | Glucose | range | yes | yes | ok |
| enzyme-kinetics | Vmax | range | no | yes | ok |
| enzyme-kinetics | Km | range | no | yes | ok |
| enzyme-kinetics | [I] inhibitor | range | no | no | inert-excepted |
| enzyme-kinetics | Ki | range | no | no | inert-excepted |
| enzyme-kinetics | Add data | button | no | yes | ok |
| enzyme-kinetics | Fit | button | no | yes | ok |
| enzyme-kinetics | Clear data | button | no | yes | ok |
| enzyme-kinetics | None | button | no | yes | ok |
| enzyme-kinetics | Comp. | button | no | yes | ok |
| enzyme-kinetics | Uncomp. | button | no | yes | ok |
| enzyme-kinetics | Mixed | button | no | yes | ok |
| enzyme-kinetics | v vs [S] | button | no | yes | ok |
| enzyme-kinetics | Lineweaver–Burk | button | no | yes | ok |
| hill-binding | P50 | range | yes | yes | ok |
| hill-binding | Hill coefficient n | range | yes | yes | ok |
| hill-binding | pO₂ cursor | range | yes | yes | ok |
| hill-binding | HbA | button | yes | yes | ok |
| hill-binding | Mb (n=1) | button | yes | yes | ok |
| hill-binding | Custom | button | yes | no | ok |
| mwc-allosteric | Allosteric constant L | range | yes | yes | ok |
| mwc-allosteric | c (T-state affinity ratio) | range | yes | yes | ok |
| mwc-allosteric | alpha cursor | range | yes | yes | ok |
| competitive-exclusion | α₁₂ | range | yes | yes | ok |
| competitive-exclusion | α₂₁ | range | yes | yes | ok |
| competitive-exclusion | K₁ | range | yes | yes | ok |
| competitive-exclusion | K₂ | range | yes | yes | ok |
| logistic | N₀ | range | yes | yes | ok |
| logistic | r | range | yes | yes | ok |
| logistic | K | range | yes | yes | ok |
| logistic | t max | range | no | yes | ok |
| predator-prey | α (prey growth) | range | yes | yes | ok |
| predator-prey | β (predation) | range | yes | yes | ok |
| predator-prey | δ (conversion) | range | yes | yes | ok |
| predator-prey | γ (predator death) | range | yes | yes | ok |
| sir | β (transmission) | range | yes | no | ok |
| sir | γ (recovery) | range | yes | no | ok |
| sir | Run | button | yes | yes | ok |
| age-structure | Fecundity f₂ | range | yes | yes | ok |
| age-structure | Survival s₀ | range | yes | yes | ok |
| drift | Population size N | range | yes | yes | ok |
| drift | Advantage of A (s) | range | yes | yes | ok |
| drift | Starting frequency p₀ | range | yes | yes | ok |
| drift | Number of populations | range | yes | yes | ok |
| drift | Generations per second | range | yes | yes | ok |
| drift | Run again | button | yes | yes | ok |
| mendel | Recombination freq. | range | no | no | inert-disabled |
| mendel | Litter size | range | no | no | inert-excepted |
| mendel | Cross | button | yes | yes | ok |
| mendel | Mono | button | no | yes | ok |
| mendel | Di | button | no | yes | ok |
| mendel | Complete | button | no | yes | ok |
| mendel | Incomplete | button | no | yes | ok |
| mendel | Codominance | button | no | yes | ok |
| hardy-weinberg | Initial p (freq A) | range | yes | yes | ok |
| hardy-weinberg | w_AA | range | yes | yes | ok |
| hardy-weinberg | w_Aa | range | yes | yes | ok |
| hardy-weinberg | w_aa | range | yes | yes | ok |
| hardy-weinberg | Mutation μ (A→a) | range | yes | yes | ok |
| hardy-weinberg | Mutation ν (a→A) | range | yes | yes | ok |
| hardy-weinberg | Migration rate m | range | yes | yes | ok |
| hardy-weinberg | Migrant freq p_m | range | yes | yes | ok |
| hardy-weinberg | speed-buttons (1×/10×/100×) | speed-button | yes | yes | ok |
| linkage | θ (recombination freq) | range | yes | yes | ok |
| linkage | Offspring N | range | yes | yes | ok |
| neutral-theory | population N | range | yes | no | ok |
| neutral-theory | initial frequency p₀ | range | yes | yes | ok |
| coalescence | sample size n | range | yes | yes | ok |
| coalescence | effective pop. size Ne | range | yes | no | ok |
| coalescence | mutation rate μ (×10⁻⁵) | range | yes | no | ok |
| selection | top fraction p | range | yes | yes | ok |
| selection | heritability h² | range | yes | yes | ok |
| selection | trait SD σ | range | yes | no | ok |
| pharmacokinetics | ke (1/h) | range | yes | yes | ok |
| pharmacokinetics | ka (1/h) | range | no | no | inert-excepted |
| pharmacokinetics | Dose D (mg) | range | yes | yes | ok |
| pharmacokinetics | IV | button | yes | yes | ok |
| pharmacokinetics | Oral | button | yes | yes | ok |
| synapse-kinetics | Time constant τ (ms) | range | yes | yes | ok |
| synapse-kinetics | Amplitude A | range | yes | yes | ok |
| stdp | A₊ | range | yes | yes | ok |
| stdp | τ₊ = τ₋ (ms) | range | yes | yes | ok |
| stdp | Δt for trajectory (ms) | range | yes | yes | ok |
| neuron | Steady input current | range | yes | yes | ok |
| neuron | Playback speed | range | yes | yes | ok |
| neuron | Inject 1 ms pulse | button | yes | yes | ok |
| neuron | TTX · block Na⁺ | button | yes | yes | ok |
| neuron | TEA · block K⁺ | button | yes | yes | ok |
| neuron | Reset cell | button | yes | yes | ok |
| goldman | P_Na / P_K | range | yes | yes | ok |
| goldman | P_Cl / P_K | range | yes | yes | ok |
| goldman | Squid axon, rest (20 °C) | button | yes | yes | ok |
| goldman | Squid axon, AP peak (20 °C) | button | yes | yes | ok |
| goldman | Mammalian muscle, rest (37 °C) | button | yes | yes | ok |
| goldman | Custom | button | yes | no | ok |
| integrate-and-fire | I (nA) | range | yes | yes | ok |
| integrate-and-fire | τ_m (ms) | range | yes | yes | ok |
| integrate-and-fire | t_ref (ms) | range | yes | yes | ok |
| cable-equation | d (μm) | range | yes | no | ok |
| cable-equation | Rm (Ω·m²) | range | yes | no | ok |
| hopfield | N (neurons) | range | yes | yes | ok |
| hopfield | M (patterns) | range | yes | no | ok |
| hopfield | Noise (bits flipped) | range | yes | yes | ok |
| population-coding | Stimulus theta | range | yes | yes | ok |
| population-coding | Tuning width sigma | range | yes | yes | ok |
| wilson-cowan | wEE | range | yes | yes | ok |
| wilson-cowan | Default | button | yes | yes | ok |
| wilson-cowan | Hopf point | button | yes | yes | ok |
| wilson-cowan | Limit cycle | button | yes | yes | ok |
| eigenvectors | [[2,1],[1,2]] | button | no | yes | ok |
| eigenvectors | [[3,0],[0,1]] | button | no | yes | ok |
| eigenvectors | [[1,2],[2,1]] | button | yes | yes | ok |
| eigenvectors | 3×3 tridiag | button | yes | yes | ok |
| phase-plane | A[0][0] | range | yes | yes | ok |
| phase-plane | A[0][1] | range | yes | yes | ok |
| phase-plane | A[1][0] | range | yes | yes | ok |
| phase-plane | A[1][1] | range | yes | yes | ok |
| phase-plane | μ (nonlinear) | range | no | yes | ok |
| ode-explorer | h (step size) | range | yes | yes | ok |
| ode-explorer | y'=−y | button | yes | yes | ok |
| ode-explorer | y'=y | button | yes | yes | ok |
| ode-explorer | logistic | button | yes | yes | ok |
| ode-explorer | stiff | button | yes | yes | ok |
| ode-explorer | Euler | button | yes | yes | ok |
| ode-explorer | Heun | button | yes | yes | ok |
| ode-explorer | RK4 | button | yes | yes | ok |
| ode-explorer | Bwd Euler | button | yes | yes | ok |
| logistic-map | r | range | yes | yes | ok |
| logistic-map | x₀ | range | no | yes | ok |
| mandelbrot | Zoom | range | yes | yes | ok |
| mandelbrot | Max iterations | range | yes | yes | ok |
| mandelbrot | Center Re | range | yes | yes | ok |
| mandelbrot | Center Im | range | yes | no | ok |
| lyapunov | r | range | yes | yes | ok |
| lyapunov | x_0 | range | no | no | inert-excepted |
| markov-chains | p (0→1) | range | yes | yes | ok |
| markov-chains | q (1→0) | range | yes | yes | ok |
| central-limit | n (sample size) | range | yes | yes | ok |
| central-limit | N (number of means) | range | yes | yes | ok |
| central-limit | Uniform[0,1] | button | yes | yes | ok |
| central-limit | Exponential | button | yes | yes | ok |
| central-limit | Bernoulli | button | yes | yes | ok |
| central-limit | χ²(3) | button | yes | yes | ok |
| central-limit | Cauchy! | button | yes | yes | ok |
| central-limit | ▶ Run | button | yes | yes | ok |
| bayes | Prior α | range | yes | yes | ok |
| bayes | Prior β | range | yes | yes | ok |
| bayes | k (successes) | range | yes | yes | ok |
| bayes | n (trials) | range | yes | yes | ok |
| information-theory | SNR (linear) | range | yes | no | ok |
| information-theory | Fair coin | button | yes | yes | ok |
| information-theory | Biased | button | yes | yes | ok |
| information-theory | Uniform 4 | button | yes | yes | ok |
| information-theory | Deterministic | button | yes | yes | ok |
| random-walk | Steps n | range | yes | yes | ok |
| random-walk | Seed | range | yes | yes | ok |
| fourier | Number of circles (terms) | range | yes | yes | ok |
| fourier | Rotation speed | range | no | yes | ok |
| fourier | Square | button | yes | yes | ok |
| fourier | Sawtooth | button | yes | yes | ok |
| fourier | Triangle | button | yes | yes | ok |
| graph-theory | K4 | button | yes | yes | ok |
| graph-theory | Tree | button | yes | yes | ok |
| graph-theory | Path | button | yes | yes | ok |
| compound-growth | Principal P | range | yes | yes | ok |
| compound-growth | Annual rate r | range | yes | yes | ok |
| compound-growth | t max (years) | range | yes | yes | ok |
| compound-growth | Annual | button | yes | yes | ok |
| compound-growth | Semi-ann. | button | yes | yes | ok |
| compound-growth | Quarterly | button | yes | yes | ok |
| compound-growth | Monthly | button | yes | yes | ok |
| compound-growth | Daily | button | yes | yes | ok |
| compound-growth | Continuous | button | yes | yes | ok |
| solow | Savings rate s | range | yes | yes | ok |
| solow | Capital share α | range | yes | yes | ok |
| solow | Initial k₀ | range | no | yes | ok |
| network-effects | initial adoption x₀ | range | yes | yes | ok |
| network-effects | link value v₁ | range | yes | yes | ok |
| network-effects | joining cost c | range | yes | yes | ok |
| supply-demand | Demand intercept a (max willingness to pay × b) | range | yes | yes | ok |
| supply-demand | Demand slope b (buyers' reaction) | range | yes | yes | ok |
| supply-demand | Supply shift c (cost base) | range | yes | yes | ok |
| supply-demand | Supply slope d (sellers' reaction) | range | yes | yes | ok |
| options-pricing | S (spot price) | range | yes | yes | ok |
| options-pricing | K (strike price) | range | yes | yes | ok |
| options-pricing | σ (volatility) | range | yes | yes | ok |
| options-pricing | r (risk-free rate) | range | yes | yes | ok |
| options-pricing | T (time to expiry) | range | yes | yes | ok |
| nash-equilibria | Matching Pennies | button | yes | yes | ok |
| nash-equilibria | Battle of Sexes | button | yes | yes | ok |
| nash-equilibria | Prisoner's Dilemma | button | yes | yes | ok |
| nash-equilibria | Coordination | button | yes | yes | ok |
| auctions | N (bidders) | range | yes | yes | ok |
| auctions | v (value) | range | yes | yes | ok |
| mechanism-design | n (bidders) | range | yes | yes | ok |
| mechanism-design | Reserve p | range | yes | yes | ok |
| voting-systems | Condorcet paradox | button | yes | yes | ok |
| voting-systems | Clear winner | button | yes | yes | ok |
| voting-systems | Borda vs Condorcet | button | yes | yes | ok |
| voting-systems | 3×ABC + 2×BCA | button | yes | yes | ok |
| voting-systems | 3×ABC + 2×BCA + 2×CBA | button | yes | yes | ok |
| tax | Tax per unit | range | yes | yes | ok |
| tax | Demand slope b (buyers’ reaction) | range | yes | yes | ok |
| tax | Supply slope d (sellers’ reaction) | range | yes | yes | ok |
| inequality | Pareto alpha | range | yes | yes | ok |
| inequality | Pareto | button | yes | yes | ok |
| inequality | Uniform | button | yes | yes | ok |
| inequality | Exponential | button | yes | yes | ok |
| signal-detection | d′ (sensitivity) | range | yes | yes | ok |
| signal-detection | c (criterion, 0 = unbiased) | range | yes | yes | ok |
| weber-fechner | Weber fraction k_W | range | yes | yes | ok |
| weber-fechner | Stevens exponent n | range | yes | yes | ok |
| weber-fechner | I max | range | no | yes | ok |
| weber-fechner | Visual | button | yes | yes | ok |
| weber-fechner | Loudness | button | yes | yes | ok |
| weber-fechner | Line | button | yes | yes | ok |
| weber-fechner | Electric | button | yes | yes | ok |
| drift-diffusion | μ (drift) | range | yes | yes | ok |
| drift-diffusion | a (boundary) | range | yes | yes | ok |
| drift-diffusion | σ (noise) | range | yes | yes | ok |
| drift-diffusion | t₀ (non-decision) | range | yes | yes | ok |
| perceptron | learning rate η | range | yes | no | ok |
| prisoner-dilemma | δ (discount factor) | range | yes | yes | ok |
| prisoner-dilemma | T (temptation) | range | yes | yes | ok |
| prisoner-dilemma | R (reward) | range | yes | yes | ok |
| rescorla-wagner | α_A | range | yes | yes | ok |
| rescorla-wagner | α_B | range | no | no | inert-excepted |
| rescorla-wagner | β | range | yes | yes | ok |
| rescorla-wagner | Acquisition | button | yes | yes | ok |
| rescorla-wagner | Extinction | button | yes | yes | ok |
| rescorla-wagner | Blocking | button | no | no | inert-excepted |
| rescorla-wagner | Overshadow | button | yes | yes | ok |
| rescorla-wagner | Overexp. | button | yes | yes | ok |
| rescorla-wagner | Cond. inhib. | button | yes | yes | ok |
| opinion-dynamics | Steps T | range | no | yes | ok |
| reinforcement-learning | γ (discount) | range | yes | no | ok |
| reinforcement-learning | α (learning rate) | range | yes | no | ok |
| reinforcement-learning | ε (exploration) | range | yes | no | ok |
| reinforcement-learning | Train 1000 episodes | button | yes | yes | ok |
| bayesian-cognitive | x₁ | range | yes | yes | ok |
| bayesian-cognitive | x₂ | range | yes | yes | ok |
| bayesian-cognitive | σ (cue noise) | range | yes | yes | ok |
| matching-law | a (sensitivity) | range | yes | yes | ok |
| matching-law | b (bias) | range | yes | yes | ok |

## Exception list (tests/inert-controls.json)

| bench | control | reason |
|---|---|---|
| orbitals | 0 | l=0 is the only valid option when n=1 (default); single-button group acts as a label, no sibling to switch to |
| enzyme-kinetics | [I] inhibitor | slider has no effect when inhibitor type is 'none' (default); only meaningful when a specific inhibitor is selected |
| enzyme-kinetics | Ki | slider has no effect when inhibitor type is 'none' (default); only meaningful when a specific inhibitor is selected |
| mendel | Litter size | slider only takes effect on next Cross button press; does not independently change readout or canvas |
| pharmacokinetics | ka (1/h) | absorption rate constant ka only affects the oral route; the bench starts in IV mode (default) where ka has no effect on the model output |
| spectra | 3 | n₂=3 is invalid when the series selector is in Brackett state (n₁=4); the harness leaves the bench in Brackett state after testing the series buttons; transitions require n₂ > n₁ |
| spectra | 4 | n₂=4 is invalid for Brackett series (n₁=4); transitions require n₂ > n₁; clicking has no effect on canvas or readout |
| spectra | 5 | n₂=5 is the default Brackett transition (n₁+1=5); after the harness activates Brackett series, n₂=5 is already selected; clicking n₂=5 recomputes the identical wavelength — no canvas or readout change |
| rescorla-wagner | α_B | αB (salience of CS_B) has no effect in the default Acquisition scenario where only CS_A is present; αB only matters in compound scenarios (Blocking, Overshadow, etc.) |
| rescorla-wagner | Blocking | Blocking scenario correctly results in V_B ≈ 0 (B learns nothing because V_A already predicts λ); this matches the Acquisition baseline (B absent, V_B = 0); both scenarios yield identical readout values (V_A ≈ 1.0000, V_B ≈ 0.0000) at default parameters |
| lyapunov | x_0 | Lyapunov exponent is an attractor property; after the 500-step transient burn-in in the Benettin algorithm, the exponent is independent of initial condition x_0 for ergodic orbits; changing x_0 does not alter λ or the sweep canvas |
