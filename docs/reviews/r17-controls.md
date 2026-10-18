# R17 Control-Effect Check

Generated: 2026-10-18
Benches tested: 89
Total controls checked: 407
Failures (unexplained inert): 0

| bench | control | type | changed_readout | changed_canvas | disabled_or_inert | status |
|---|---|---|---|---|---|---|
| particle-in-box | n | range | yes | yes | no | ok |
| particle-in-box | L (nm) | range | yes | yes | no | ok |
| pendulum | Release angle | range | yes | yes | no | ok |
| pendulum | Rod length | range | yes | yes | no | ok |
| pendulum | Friction γ | range | yes | yes | no | ok |
| pendulum | Restart | button | yes | yes | no | ok |
| oscillators | ω₀ (rad/s) | range | yes | yes | no | ok |
| oscillators | γ (s⁻¹) | range | yes | yes | no | ok |
| oscillators | F₀ (m/s²) | range | yes | yes | no | ok |
| oscillators | ω (rad/s) | range | yes | yes | no | ok |
| orbits | a (AU) | range | yes | no | no | ok |
| orbits | e | range | yes | yes | no | ok |
| orbits | Orbits | range | yes | yes | no | ok |
| special-relativity | velocity β = v/c | range | yes | yes | no | ok |
| special-relativity | object β_u (addition) | range | yes | no | no | ok |
| special-relativity | frame β_v (addition) | range | yes | no | no | ok |
| quarks | 3 quarks | button | yes | yes | no | ok |
| quarks | Quark + antiquark | button | yes | no | no | ok |
| quarks | u  +2/3 | button | no | yes | yes | ok |
| quarks | d  −1/3 | button | no | yes | yes | ok |
| quarks | s  −1/3 | button | no | yes | yes | ok |
| quarks | ū  −2/3 | button | no | yes | yes | ok |
| quarks | d̄  +1/3 | button | no | yes | yes | ok |
| quarks | s̄  +1/3 | button | no | yes | yes | ok |
| quarks | Clear | button | yes | yes | no | ok |
| quarks | Load proton | button | yes | yes | no | ok |
| rc-circuit | R (Ω) | range | yes | yes | no | ok |
| rc-circuit | C (μF) | range | yes | yes | no | ok |
| rc-circuit | V₀ (V) | range | yes | yes | no | ok |
| rc-circuit | Charging | button | no | yes | no | ok |
| rc-circuit | Discharging | button | yes | no | no | ok |
| lc-oscillator | R (Ω) | range | yes | yes | no | ok |
| lc-oscillator | L (mH) | range | yes | yes | no | ok |
| lc-oscillator | C (μF) | range | yes | yes | no | ok |
| lc-oscillator | Step response | button | yes | no | no | ok |
| lc-oscillator | Frequency response | button | yes | no | no | ok |
| wave-interference | Wavelength λ (nm) | range | yes | yes | no | ok |
| wave-interference | Slit separation d (mm) | range | yes | yes | no | ok |
| wave-interference | Screen distance L (m) | range | yes | yes | no | ok |
| standing-waves | Harmonic n | range | yes | yes | no | ok |
| standing-waves | Length L (m) | range | yes | yes | no | ok |
| standing-waves | String | button | no | yes | no | ok |
| standing-waves | Open pipe | button | yes | no | no | ok |
| standing-waves | Closed pipe | button | yes | no | no | ok |
| carnot | T_h (K) | range | yes | yes | no | ok |
| carnot | T_c (K) | range | yes | yes | no | ok |
| ideal-gas | Temperature T | range | yes | yes | no | ok |
| maxwell-boltzmann | Temperature T | range | yes | no | no | ok |
| maxwell-boltzmann | He | button | yes | no | no | ok |
| maxwell-boltzmann | N₂ | button | yes | no | no | ok |
| maxwell-boltzmann | O₂ | button | yes | no | no | ok |
| maxwell-boltzmann | Ar | button | yes | no | no | ok |
| maxwell-boltzmann | CO₂ | button | yes | no | no | ok |
| maxwell-boltzmann | Compare with T/2 | button | yes | no | no | ok |
| van-der-waals | T_r = T/T_c | range | yes | no | no | ok |
| entropy-mixing | x₁ (mol fraction A) | range | yes | yes | no | ok |
| ising | Temperature T | range | yes | yes | no | ok |
| ising | Ordered | button | yes | no | no | ok |
| ising | Random | button | yes | no | no | ok |
| radioactive-decay | N₀ (initial atoms) | range | yes | yes | no | ok |
| radioactive-decay | t max (half-lives) | range | yes | yes | no | ok |
| radioactive-decay | ¹⁴C | button | yes | no | no | ok |
| radioactive-decay | ²³⁸U | button | yes | no | no | ok |
| radioactive-decay | ¹³¹I | button | yes | no | no | ok |
| radioactive-decay | ²²⁶Ra | button | yes | no | no | ok |
| radioactive-decay | Continuous | button | yes | yes | no | ok |
| radioactive-decay | Stochastic | button | yes | no | no | ok |
| radioactive-decay | Reset walk | button | yes | yes | yes | ok |
| titration | [Acid] | range | yes | yes | no | ok |
| titration | [Base] | range | yes | yes | no | ok |
| titration | Va (acid vol.) | range | yes | yes | no | ok |
| titration | Strong | button | no | yes | no | ok |
| titration | Acetic | button | yes | no | no | ok |
| titration | Ammonium | button | yes | no | no | ok |
| titration | Carbonic | button | yes | no | no | ok |
| buffers | Concentration C (mol/L) | range | yes | yes | no | ok |
| buffers | Cursor pH | range | yes | no | no | ok |
| buffers | Acetic acid | button | yes | yes | no | ok |
| buffers | Phosphoric acid | button | yes | no | no | ok |
| buffers | Carbonic acid | button | yes | no | no | ok |
| buffers | Citric acid | button | yes | no | no | ok |
| buffers | Ammonium | button | yes | no | no | ok |
| orbitals | 1 | button | no | yes | no | ok |
| orbitals | 2 | button | yes | no | no | ok |
| orbitals | 3 | button | yes | no | no | ok |
| orbitals | 4 | button | yes | no | no | ok |
| orbitals | 0 | button | no | yes | no | ok |
| orbitals | 0 | button | no | no | no | inert-excepted |
| periodic-table | Electronegativity | button | no | yes | no | ok |
| periodic-table | vdW radius | button | yes | no | no | ok |
| periodic-table | Ionization E | button | yes | no | no | ok |
| periodic-table | Table | button | no | yes | no | ok |
| periodic-table | Trend | button | yes | no | no | ok |
| spectra | H | button | no | yes | no | ok |
| spectra | D | button | yes | no | no | ok |
| spectra | Vacuum | button | no | yes | no | ok |
| spectra | Air | button | yes | no | no | ok |
| spectra | Lyman | button | yes | no | no | ok |
| spectra | Balmer | button | yes | no | no | ok |
| spectra | Paschen | button | yes | no | no | ok |
| spectra | Brackett | button | yes | no | no | ok |
| spectra | 3 | button | yes | no | no | ok |
| spectra | 4 | button | yes | no | no | ok |
| spectra | 5 | button | yes | no | no | ok |
| spectra | 6 | button | yes | no | no | ok |
| spectra | 7 | button | yes | no | no | ok |
| equilibrium | Temperature | range | yes | yes | no | ok |
| equilibrium | Barrier height Ea | range | yes | yes | no | ok |
| equilibrium | Reaction energy ΔH | range | yes | yes | no | ok |
| equilibrium | Playback speed | range | yes | yes | no | ok |
| equilibrium | Restart | button | yes | yes | no | ok |
| equilibrium | Catalyst off | button | no | yes | no | ok |
| equilibrium | Add A (+0.5 M) | button | yes | yes | no | ok |
| equilibrium | Remove all C | button | no | yes | no | ok |
| gibbs | ΔH | range | yes | no | no | ok |
| gibbs | ΔS | range | yes | yes | no | ok |
| gibbs | T cursor | range | yes | no | no | ok |
| gibbs | Ice fusion | button | yes | yes | no | ok |
| gibbs | Custom | button | yes | no | no | ok |
| hess | Methane combustion | button | yes | yes | no | ok |
| hess | Ethanol combustion | button | yes | no | no | ok |
| rate-laws | [A]₀ | range | yes | yes | no | ok |
| rate-laws | k | range | yes | yes | no | ok |
| rate-laws | t max | range | yes | yes | no | ok |
| rate-laws | 0th | button | yes | no | no | ok |
| rate-laws | 1st | button | yes | no | no | ok |
| rate-laws | 2nd | button | yes | no | no | ok |
| mechanisms | k₁ | range | yes | yes | no | ok |
| mechanisms | k₂ | range | yes | yes | no | ok |
| mechanisms | [A]₀ | range | yes | yes | no | ok |
| mechanisms | t max | range | yes | yes | no | ok |
| mechanisms | Show SSA for [B] | button | no | yes | no | ok |
| nernst-cell | T (K) | range | yes | yes | no | ok |
| nernst-cell | log₁₀(Q) | range | yes | yes | no | ok |
| butler-volmer | α | range | yes | yes | no | ok |
| butler-volmer | T (K) | range | yes | yes | no | ok |
| butler-volmer | η_max (V) | range | yes | yes | no | ok |
| vsepr | AX2 | button | yes | no | no | ok |
| vsepr | AX3 | button | yes | no | no | ok |
| vsepr | AX2E | button | yes | no | no | ok |
| vsepr | AX4 | button | yes | no | no | ok |
| vsepr | AX3E | button | yes | no | no | ok |
| vsepr | AX2E2 | button | yes | no | no | ok |
| vsepr | AX5 | button | yes | no | no | ok |
| vsepr | AX4E | button | yes | no | no | ok |
| vsepr | AX3E2 | button | yes | no | no | ok |
| vsepr | AX6 | button | yes | no | no | ok |
| vsepr | AX5E | button | yes | no | no | ok |
| vsepr | AX4E2 | button | yes | no | no | ok |
| langmuir | Equilibrium constant K | range | yes | yes | no | ok |
| langmuir | Pressure cursor | range | yes | yes | no | ok |
| central-dogma | Mutation position | range | yes | yes | no | ok |
| central-dogma | Apply mutation | button | no | yes | no | ok |
| central-dogma | β-globin | button | no | yes | no | ok |
| central-dogma | Sickle-cell | button | yes | no | no | ok |
| central-dogma | GFP | button | yes | no | no | ok |
| central-dogma | Substitution | button | no | yes | no | ok |
| central-dogma | Insertion | button | yes | no | no | ok |
| central-dogma | Deletion | button | yes | no | no | ok |
| genetic-code | U | button | yes | yes | no | ok |
| genetic-code | C | button | yes | no | no | ok |
| genetic-code | A | button | yes | no | no | ok |
| genetic-code | G | button | yes | no | no | ok |
| genetic-code | U | button | yes | no | no | ok |
| genetic-code | C | button | yes | no | no | ok |
| genetic-code | A | button | yes | no | no | ok |
| genetic-code | G | button | yes | no | no | ok |
| genetic-code | U | button | yes | no | no | ok |
| genetic-code | C | button | yes | no | no | ok |
| genetic-code | A | button | yes | no | no | ok |
| genetic-code | G | button | yes | no | no | ok |
| pcr | Initial copies N₀ | range | yes | yes | no | ok |
| pcr | Efficiency E | range | yes | yes | no | ok |
| pcr | Cycles | range | yes | yes | no | ok |
| pcr | Threshold | range | yes | yes | no | ok |
| lac-operon | Lactose | range | yes | yes | no | ok |
| lac-operon | Glucose | range | yes | yes | no | ok |
| enzyme-kinetics | Vmax | range | yes | yes | no | ok |
| enzyme-kinetics | Km | range | yes | yes | no | ok |
| enzyme-kinetics | [I] inhibitor | range | yes | no | no | ok |
| enzyme-kinetics | Ki | range | yes | no | no | ok |
| enzyme-kinetics | Add data | button | no | yes | no | ok |
| enzyme-kinetics | Fit | button | no | no | no | inert-excepted |
| enzyme-kinetics | Clear data | button | no | yes | no | ok |
| enzyme-kinetics | None | button | no | yes | no | ok |
| enzyme-kinetics | Comp. | button | yes | no | no | ok |
| enzyme-kinetics | Uncomp. | button | yes | no | no | ok |
| enzyme-kinetics | Mixed | button | yes | no | no | ok |
| enzyme-kinetics | v vs [S] | button | no | yes | no | ok |
| enzyme-kinetics | Lineweaver–Burk | button | yes | no | no | ok |
| hill-binding | P50 | range | yes | yes | no | ok |
| hill-binding | Hill coefficient n | range | yes | yes | no | ok |
| hill-binding | pO₂ cursor | range | yes | yes | no | ok |
| hill-binding | HbA | button | yes | yes | no | ok |
| hill-binding | Mb (n=1) | button | yes | no | no | ok |
| hill-binding | Custom | button | yes | no | no | ok |
| mwc-allosteric | Allosteric constant L | range | yes | yes | no | ok |
| mwc-allosteric | c (T-state affinity ratio) | range | yes | yes | no | ok |
| mwc-allosteric | alpha cursor | range | yes | yes | no | ok |
| competitive-exclusion | α₁₂ | range | yes | yes | no | ok |
| competitive-exclusion | α₂₁ | range | yes | yes | no | ok |
| competitive-exclusion | K₁ | range | yes | yes | no | ok |
| competitive-exclusion | K₂ | range | yes | yes | no | ok |
| logistic | N₀ | range | yes | yes | no | ok |
| logistic | r | range | yes | yes | no | ok |
| logistic | K | range | yes | yes | no | ok |
| logistic | t max | range | yes | yes | no | ok |
| predator-prey | α (prey growth) | range | yes | yes | no | ok |
| predator-prey | β (predation) | range | yes | yes | no | ok |
| predator-prey | δ (conversion) | range | yes | yes | no | ok |
| predator-prey | γ (predator death) | range | yes | yes | no | ok |
| sir | β (transmission) | range | yes | yes | no | ok |
| sir | γ (recovery) | range | yes | no | no | ok |
| sir | Run | button | no | no | no | inert-excepted |
| age-structure | Fecundity f₂ | range | yes | yes | no | ok |
| age-structure | Survival s₀ | range | yes | yes | no | ok |
| drift | Population size N | range | yes | yes | no | ok |
| drift | Advantage of A (s) | range | yes | yes | no | ok |
| drift | Starting frequency p₀ | range | yes | yes | no | ok |
| drift | Number of populations | range | yes | yes | no | ok |
| drift | Generations per second | range | yes | yes | no | ok |
| drift | Run again | button | yes | yes | no | ok |
| mendel | Recombination freq. | range | yes | no | yes | ok |
| mendel | Litter size | range | yes | no | no | ok |
| mendel | Cross | button | yes | yes | no | ok |
| mendel | Mono | button | no | yes | no | ok |
| mendel | Di | button | yes | no | no | ok |
| mendel | Complete | button | no | yes | no | ok |
| mendel | Incomplete | button | yes | no | no | ok |
| mendel | Codominance | button | yes | no | no | ok |
| hardy-weinberg | Initial p (freq A) | range | yes | yes | no | ok |
| hardy-weinberg | w_AA | range | yes | yes | no | ok |
| hardy-weinberg | w_Aa | range | yes | yes | no | ok |
| hardy-weinberg | w_aa | range | yes | yes | no | ok |
| hardy-weinberg | Mutation μ (A→a) | range | yes | yes | no | ok |
| hardy-weinberg | Mutation ν (a→A) | range | yes | yes | no | ok |
| hardy-weinberg | Migration rate m | range | yes | yes | no | ok |
| hardy-weinberg | Migrant freq p_m | range | yes | yes | no | ok |
| hardy-weinberg | speed-buttons (1×/10×/100×) | speed-button | yes | yes | no | ok |
| linkage | θ (recombination freq) | range | yes | yes | no | ok |
| linkage | Offspring N | range | yes | yes | no | ok |
| neutral-theory | population N | range | yes | no | no | ok |
| neutral-theory | initial frequency p₀ | range | yes | yes | no | ok |
| coalescence | sample size n | range | yes | yes | no | ok |
| coalescence | effective pop. size Ne | range | yes | no | no | ok |
| coalescence | mutation rate μ (×10⁻⁵) | range | yes | no | no | ok |
| selection | top fraction p | range | yes | yes | no | ok |
| selection | heritability h² | range | yes | yes | no | ok |
| selection | trait SD σ | range | yes | no | no | ok |
| pharmacokinetics | ke (1/h) | range | yes | yes | no | ok |
| pharmacokinetics | ka (1/h) | range | yes | no | no | ok |
| pharmacokinetics | Dose D (mg) | range | yes | yes | no | ok |
| pharmacokinetics | IV | button | yes | yes | no | ok |
| pharmacokinetics | Oral | button | yes | no | no | ok |
| synapse-kinetics | Time constant τ (ms) | range | yes | yes | no | ok |
| synapse-kinetics | Amplitude A | range | yes | yes | no | ok |
| stdp | A₊ | range | yes | yes | no | ok |
| stdp | τ₊ = τ₋ (ms) | range | yes | yes | no | ok |
| stdp | Δt for trajectory (ms) | range | yes | yes | no | ok |
| neuron | Steady input current | range | yes | yes | no | ok |
| neuron | Playback speed | range | yes | yes | no | ok |
| neuron | Inject 1 ms pulse | button | yes | yes | no | ok |
| neuron | TTX · block Na⁺ | button | yes | no | no | ok |
| neuron | TEA · block K⁺ | button | yes | no | no | ok |
| neuron | Reset cell | button | yes | yes | no | ok |
| goldman | P_Na / P_K | range | yes | yes | no | ok |
| goldman | P_Cl / P_K | range | yes | yes | no | ok |
| goldman | Squid axon, rest (20 °C) | button | yes | yes | no | ok |
| goldman | Squid axon, AP peak (20 °C) | button | yes | no | no | ok |
| goldman | Mammalian muscle, rest (37 °C) | button | yes | no | no | ok |
| goldman | Custom | button | yes | no | no | ok |
| integrate-and-fire | I (nA) | range | yes | yes | no | ok |
| integrate-and-fire | τ_m (ms) | range | yes | yes | no | ok |
| integrate-and-fire | t_ref (ms) | range | yes | yes | no | ok |
| cable-equation | d (μm) | range | yes | no | no | ok |
| cable-equation | Rm (Ω·m²) | range | yes | no | no | ok |
| hopfield | N (neurons) | range | yes | yes | no | ok |
| hopfield | M (patterns) | range | yes | no | no | ok |
| hopfield | Noise (bits flipped) | range | yes | yes | no | ok |
| population-coding | Stimulus theta | range | yes | yes | no | ok |
| population-coding | Tuning width sigma | range | yes | yes | no | ok |
| wilson-cowan | wEE | range | yes | yes | no | ok |
| wilson-cowan | Default | button | yes | yes | no | ok |
| wilson-cowan | Hopf point | button | yes | no | no | ok |
| wilson-cowan | Limit cycle | button | yes | no | no | ok |
| eigenvectors | [[2,1],[1,2]] | button | no | yes | no | ok |
| eigenvectors | [[3,0],[0,1]] | button | yes | no | no | ok |
| eigenvectors | [[1,2],[2,1]] | button | yes | no | no | ok |
| eigenvectors | 3×3 tridiag | button | yes | no | no | ok |
| phase-plane | A[0][0] | range | yes | yes | no | ok |
| phase-plane | A[0][1] | range | yes | yes | no | ok |
| phase-plane | A[1][0] | range | yes | yes | no | ok |
| phase-plane | A[1][1] | range | yes | yes | no | ok |
| phase-plane | μ (nonlinear) | range | yes | yes | no | ok |
| ode-explorer | h (step size) | range | yes | yes | no | ok |
| ode-explorer | y'=−y | button | yes | yes | no | ok |
| ode-explorer | y'=y | button | yes | no | no | ok |
| ode-explorer | logistic | button | yes | no | no | ok |
| ode-explorer | stiff | button | yes | no | no | ok |
| ode-explorer | Euler | button | yes | no | no | ok |
| ode-explorer | Heun | button | yes | no | no | ok |
| ode-explorer | RK4 | button | yes | no | no | ok |
| ode-explorer | Bwd Euler | button | yes | no | no | ok |
| logistic-map | r | range | yes | yes | no | ok |
| logistic-map | x₀ | range | yes | yes | no | ok |
| markov-chains | p (0→1) | range | yes | yes | no | ok |
| markov-chains | q (1→0) | range | yes | yes | no | ok |
| central-limit | n (sample size) | range | yes | yes | no | ok |
| central-limit | N (number of means) | range | yes | yes | no | ok |
| central-limit | Uniform[0,1] | button | yes | yes | no | ok |
| central-limit | Exponential | button | yes | no | no | ok |
| central-limit | Bernoulli | button | yes | no | no | ok |
| central-limit | χ²(3) | button | yes | no | no | ok |
| central-limit | Cauchy! | button | yes | no | no | ok |
| central-limit | ▶ Run | button | yes | yes | no | ok |
| bayes | Prior α | range | yes | yes | no | ok |
| bayes | Prior β | range | yes | yes | no | ok |
| bayes | k (successes) | range | yes | yes | no | ok |
| bayes | n (trials) | range | yes | yes | no | ok |
| information-theory | SNR (linear) | range | yes | no | no | ok |
| information-theory | Fair coin | button | yes | yes | no | ok |
| information-theory | Biased | button | yes | no | no | ok |
| information-theory | Uniform 4 | button | yes | no | no | ok |
| information-theory | Deterministic | button | yes | no | no | ok |
| random-walk | Steps n | range | yes | yes | no | ok |
| random-walk | Seed | range | yes | yes | no | ok |
| fourier | Number of circles (terms) | range | yes | yes | no | ok |
| fourier | Rotation speed | range | yes | yes | no | ok |
| fourier | Square | button | yes | yes | no | ok |
| fourier | Sawtooth | button | yes | no | no | ok |
| fourier | Triangle | button | yes | no | no | ok |
| graph-theory | K4 | button | yes | yes | no | ok |
| graph-theory | Tree | button | yes | no | no | ok |
| graph-theory | Path | button | yes | no | no | ok |
| compound-growth | Principal P | range | yes | yes | no | ok |
| compound-growth | Annual rate r | range | yes | yes | no | ok |
| compound-growth | t max (years) | range | yes | yes | no | ok |
| compound-growth | Annual | button | yes | yes | no | ok |
| compound-growth | Semi-ann. | button | yes | no | no | ok |
| compound-growth | Quarterly | button | yes | no | no | ok |
| compound-growth | Monthly | button | yes | no | no | ok |
| compound-growth | Daily | button | yes | no | no | ok |
| compound-growth | Continuous | button | yes | no | no | ok |
| solow | Savings rate s | range | yes | yes | no | ok |
| solow | Capital share α | range | yes | yes | no | ok |
| solow | Initial k₀ | range | yes | yes | no | ok |
| network-effects | initial adoption x₀ | range | yes | yes | no | ok |
| network-effects | link value v₁ | range | yes | yes | no | ok |
| network-effects | joining cost c | range | yes | yes | no | ok |
| supply-demand | Demand intercept a (max willingness to pay × b) | range | yes | yes | no | ok |
| supply-demand | Demand slope b (buyers' reaction) | range | yes | yes | no | ok |
| supply-demand | Supply shift c (cost base) | range | yes | yes | no | ok |
| supply-demand | Supply slope d (sellers' reaction) | range | yes | yes | no | ok |
| options-pricing | S (spot price) | range | yes | yes | no | ok |
| options-pricing | K (strike price) | range | yes | yes | no | ok |
| options-pricing | σ (volatility) | range | yes | yes | no | ok |
| options-pricing | r (risk-free rate) | range | yes | yes | no | ok |
| options-pricing | T (time to expiry) | range | yes | yes | no | ok |
| nash-equilibria | Matching Pennies | button | yes | yes | no | ok |
| nash-equilibria | Battle of Sexes | button | yes | no | no | ok |
| nash-equilibria | Prisoner's Dilemma | button | yes | no | no | ok |
| nash-equilibria | Coordination | button | yes | no | no | ok |
| auctions | N (bidders) | range | yes | yes | no | ok |
| auctions | v (value) | range | yes | yes | no | ok |
| voting-systems | Condorcet paradox | button | yes | yes | no | ok |
| voting-systems | Clear winner | button | yes | no | no | ok |
| voting-systems | Borda vs Condorcet | button | yes | no | no | ok |
| voting-systems | 3×ABC + 2×BCA | button | yes | no | no | ok |
| voting-systems | 3×ABC + 2×BCA + 2×CBA | button | yes | no | no | ok |
| tax | Tax per unit | range | yes | yes | no | ok |
| tax | Demand slope b (buyers’ reaction) | range | yes | yes | no | ok |
| tax | Supply slope d (sellers’ reaction) | range | yes | yes | no | ok |
| inequality | Pareto alpha | range | yes | yes | no | ok |
| inequality | Pareto | button | yes | yes | no | ok |
| inequality | Uniform | button | yes | no | no | ok |
| inequality | Exponential | button | yes | no | no | ok |
| signal-detection | d′ (sensitivity) | range | yes | yes | no | ok |
| signal-detection | c (criterion, 0 = unbiased) | range | yes | yes | no | ok |
| weber-fechner | Weber fraction k_W | range | yes | yes | no | ok |
| weber-fechner | Stevens exponent n | range | yes | yes | no | ok |
| weber-fechner | I max | range | yes | yes | no | ok |
| weber-fechner | Visual | button | yes | yes | no | ok |
| weber-fechner | Loudness | button | yes | no | no | ok |
| weber-fechner | Line | button | yes | no | no | ok |
| weber-fechner | Electric | button | yes | no | no | ok |
| drift-diffusion | μ (drift) | range | yes | yes | no | ok |
| drift-diffusion | a (boundary) | range | yes | yes | no | ok |
| drift-diffusion | σ (noise) | range | yes | yes | no | ok |
| drift-diffusion | t₀ (non-decision) | range | yes | yes | no | ok |
| perceptron | learning rate η | range | yes | no | no | ok |
| prisoner-dilemma | δ (discount factor) | range | yes | yes | no | ok |
| prisoner-dilemma | T (temptation) | range | yes | yes | no | ok |
| prisoner-dilemma | R (reward) | range | yes | yes | no | ok |
| rescorla-wagner | α_A | range | yes | yes | no | ok |
| rescorla-wagner | α_B | range | yes | no | no | ok |
| rescorla-wagner | β | range | yes | yes | no | ok |
| rescorla-wagner | Acquisition | button | yes | yes | no | ok |
| rescorla-wagner | Extinction | button | yes | no | no | ok |
| rescorla-wagner | Blocking | button | yes | no | no | ok |
| rescorla-wagner | Overshadow | button | yes | no | no | ok |
| rescorla-wagner | Overexp. | button | yes | no | no | ok |
| rescorla-wagner | Cond. inhib. | button | yes | no | no | ok |
| opinion-dynamics | Steps T | range | yes | yes | no | ok |
| reinforcement-learning | γ (discount) | range | yes | no | no | ok |
| reinforcement-learning | α (learning rate) | range | yes | no | no | ok |
| reinforcement-learning | ε (exploration) | range | yes | no | no | ok |
| reinforcement-learning | Train 1000 episodes | button | yes | yes | no | ok |

## Exception list (tests/inert-controls.json)

| bench | control | reason |
|---|---|---|
| orbitals | 0 | l=0 is the only valid option when n=1 (default); single-button group acts as a label, no sibling to switch to |
| enzyme-kinetics | Fit | fit result stored in _fitResult but not passed to view or ReadoutPanel; canvas does not change when fit is computed |
| sir | Run | model auto-runs to completion via update() before button is pressed; Run has no effect once I < 1e-8 |
| central-limit | ▶ Run | model uses seeded RNG (seed=42); run() always produces identical results — deterministic by design |
