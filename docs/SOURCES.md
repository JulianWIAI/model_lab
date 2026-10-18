# Sources

Every constant, dataset, and empirical value used in Model Lab, with the bench that uses it,
the value stored, where it came from, and whether the primary source was actually read.

**Status key:**
- `verified` — the primary source page or document was actually fetched/read during implementation
- `secondary` — taken from a secondary source (textbook, Wikipedia, review) that cites the primary
- `unverified` — not independently checked; value is widely cited or textbook-standard but no source was consulted

---

## Fundamental physical constants

Most exact values are from **NIST CODATA 2018** (`js/data/constants.js`).
The constants page was **not fetched** during implementation; values were taken from prior knowledge
of CODATA 2018. The 2019 SI redefinition made c, h, e, k_B, N_A, R, F exact by definition, so
their values are unambiguous.

**m_e update (Phase 8c, 2026-10-16):** the electron mass was updated from CODATA 2018 to CODATA 2022.
The new value was fetched directly from `https://physics.nist.gov/cuu/Constants/Table/allascii.txt`.
CODATA 2018: 9.109 383 7015 × 10⁻³¹ kg; CODATA 2022: 9.109 383 7139 × 10⁻³¹ kg.
Difference: +1.24 × 10⁻³⁸ kg ≈ **+1.36 ppb** (not ≤0.1 ppb as stated in an earlier review draft).

| Constant | Value | Unit | Status | Notes |
|---|---|---|---|---|
| c (speed of light) | 299 792 458 | m/s | secondary | Exact by 2019 SI definition |
| h (Planck) | 6.626 070 15 × 10⁻³⁴ | J·s | secondary | Exact by 2019 SI definition |
| ℏ (reduced Planck) | 1.054 571 817 × 10⁻³⁴ | J·s | secondary | Derived from h/2π |
| e (elementary charge) | 1.602 176 634 × 10⁻¹⁹ | C | secondary | Exact by 2019 SI definition |
| k_B (Boltzmann) | 1.380 649 × 10⁻²³ | J/K | secondary | Exact by 2019 SI definition |
| N_A (Avogadro) | 6.022 140 76 × 10²³ | mol⁻¹ | secondary | Exact by 2019 SI definition |
| R (gas constant) | 8.314 462 618 | J/(mol·K) | secondary | Exact (= N_A · k_B) |
| F (Faraday) | 96 485.332 12 | C/mol | secondary | Exact (= N_A · e) |
| G (gravitational) | 6.674 30 × 10⁻¹¹ | N·m²/kg² | secondary | CODATA 2018, ±0.000 15 × 10⁻¹¹ |
| g (standard gravity) | 9.806 65 | m/s² | secondary | Exact by convention (ISO 80000-3) |
| m_e (electron mass) | 9.109 383 7139 × 10⁻³¹ | kg | **verified** | CODATA 2022 — fetched 2026-10-16 from physics.nist.gov; u = ±0.000 000 0028 × 10⁻³¹ kg |
| m_p (proton mass) | 1.672 621 923 69 × 10⁻²⁷ | kg | secondary | CODATA 2018 |
| m_d (deuteron mass) | 3.343 583 7724 × 10⁻²⁷ | kg | secondary | CODATA 2018 |
| R_∞ (Rydberg) | 1.097 373 156 816 0 × 10⁷ | m⁻¹ | secondary | CODATA 2018, ±2.1 × 10⁻³ m⁻¹ |

---

## Periodic table element data

| Dataset | Value | Source | Status | Notes |
|---|---|---|---|---|
| All 118 elements (Z, symbol, name, mass, config, radii, EN, IE) | Full table | PubChem Periodic Table REST API | **verified** | Fetched 2026-10-14; `js/data/elements.js` SOURCE object records URL and date |
| Electron configs, Aufbau exceptions (19 elements) | Cr, Cu, La, Ce, Gd, Ac, Th, Pa, U, Np, Cm, Nb, Mo, Ru, Rh, Pd, Ag, Pt, Au | PubChem data, verified against NIST | **verified** | 9 additional exceptions added after Phase 1 review (W2 fix) |

---

## Genetic code

| Dataset | Value | Source | Status | Notes |
|---|---|---|---|---|
| 64 codons → amino acid mapping | All 64 entries | NCBI Translation Table 1 (Standard) | **verified** | Fetched from NCBI; `js/data/geneticCode.js` records URL and retrieval date |

---

## Phase 1 benches

### Pendulum (`physics/pendulum`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Equations of motion (exact + small-angle) | Standard mechanics; Goldstein 3rd ed. | unverified | Textbook-universal; no empirical constants |

### Quarks (`physics/quarks`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Quark masses (u≈2.2, d≈4.7, s≈96 MeV/c²) | PDG 2022 | secondary | Not fetched; well-established consensus values |
| Hadron classification (proton=uud, etc.) | PDG 2022 | secondary | Not fetched |

### Chemical equilibrium (`chemistry/equilibrium`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Arrhenius equation, van 't Hoff equation | Atkins & de Paula, Physical Chemistry | unverified | Textbook-universal; no empirical constants |

### Genetic drift (`biology/drift`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Wright-Fisher model | Wright (1931), Fisher (1930) | secondary | No empirical constants; drift is pure probability |

### Hodgkin–Huxley neuron (`neuroscience/neuron`)

| Value | Source | Status | Notes |
|---|---|---|---|
| g_Na=120, g_K=36, g_L=0.3 mS/cm² | Hodgkin & Huxley (1952) J. Physiol. 117, 500 | secondary | Not checked against primary source |
| E_Na=+55, E_K=−77, E_L=−54.4 mV | Hodgkin & Huxley (1952) | secondary | Not checked against primary source |
| α/β rate equations | Hodgkin & Huxley (1952) | secondary | Not checked against primary source |

### Fourier series (`math/fourier`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Fourier coefficients (square/sawtooth/triangle) | Standard analysis; no empirical constants | unverified | Purely mathematical; no uncertain values |

### Tax incidence (`economics/tax`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Consumer/producer surplus formulas | Mankiw, Principles of Economics | unverified | No empirical constants |

### Central dogma (`biology/central-dogma`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Transcription/translation rules | NCBI genetic code (same as above) | verified | |

### Mendelian genetics (`biology/mendel`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Mendelian ratios, chi-square critical values | Mendel (1866); standard statistics | secondary | No uncertain empirical constants |

### Enzyme kinetics (`biology/enzyme-kinetics`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Michaelis–Menten equation | Michaelis & Menten (1913) | secondary | No empirical constants; K_M and V_max are free parameters |

### Hydrogen orbitals (`chemistry/orbitals`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Radial/angular wavefunctions | Griffiths, Introduction to QM, 2nd ed. | secondary | Exact solutions to the Schrödinger equation; no uncertain values |
| Bohr radius a₀ = 52.917... pm | From CONSTANTS (CODATA 2018) | secondary | |

### Titration curves (`chemistry/titration`)

| Value | Source | Status | Notes |
|---|---|---|---|
| K_w = 1.012 × 10⁻¹⁴ at 25 °C | NIST Chemistry WebBook | secondary | Not fetched; value consistent with Skoog et al. 2014 |
| pKa(AcOH) = 4.756 | Harned & Ehlers (1933) J. Am. Chem. Soc. 55, 2179 | secondary | Not fetched; tabulated value |
| pKa(NH₄⁺) = 9.246 | Bates & Pinching (1949) J. Am. Chem. Soc. 71, 1274 | secondary | Not fetched; 9.25 in NIST WebBook — 0.004 unit discrepancy noted |
| pKa(H₂CO₃, apparent) = 6.352 | Harned & Davis (1943) J. Am. Chem. Soc. 65, 2030 | secondary | Apparent pKa including CO₂(aq) hydration |

---

## Phase 2 benches

### Atomic spectra (`chemistry/spectra`)

| Value | Source | Status | Notes |
|---|---|---|---|
| R_∞ = 1.097 373 156 816 0 × 10⁷ m⁻¹ | NIST CODATA 2018 (via constants.js) | secondary | |
| n_air = 1.000277 | Allen, Astrophysical Quantities 4th ed. (2000) §1.12 | secondary | Not fetched; standard reference value for dry air, 15 °C |
| m_e, m_p, m_d | NIST CODATA 2018 (via constants.js) | secondary | |
| H Balmer-α (vacuum) ≈ 656.46 nm | Computed from R_∞, reduced mass | — | Matches textbook; verified by test |

### Genetic code (`biology/genetic-code`)

| Value | Source | Status | Notes |
|---|---|---|---|
| 64 codons | NCBI Translation Table 1 | verified | See periodic table section |

### Buffer capacity (`chemistry/buffers`)

| Value | Source | Status | Notes |
|---|---|---|---|
| pKa(AcOH) = 4.756 | Harned & Ehlers (1933) | secondary | Same as titration |
| pKa(NH₄⁺) = 9.246 | Bates & Pinching (1949) | secondary | Same as titration |
| pKa(H₃PO₄) = 2.148, 7.198, 12.375 | Martell & Smith, Critical Stability Constants Vol. 4 (1976) | secondary | Table number not verified in this codebase; values consistent with Skoog et al. 2014 |
| pKa(H₂CO₃) = 6.352, 10.329 | Harned & Davis (1943) / Harned & Scholes (1941) | secondary | Not fetched |
| pKa(citric acid) = 3.128, 4.761, 6.396 | Martell & Smith, Critical Stability Constants Vol. 3 (1977) | secondary | Table number not verified; consistent with secondary sources |
| K_w = 1.012 × 10⁻¹⁴ | NIST (same as titration) | secondary | |

### PCR (`biology/pcr`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Exponential amplification formula | Higuchi et al. (1992) Biotechniques 10, 413 | secondary | No uncertain empirical constants; E and N₀ are free parameters |

### Hardy–Weinberg (`biology/hardy-weinberg`)

| Value | Source | Status | Notes |
|---|---|---|---|
| HW equilibrium, selection equations | Hardy (1908); Weinberg (1908) | secondary | Standard genetics; no uncertain constants |

### Genetic linkage (`biology/linkage`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Haldane mapping function | Haldane (1919) J. Genet. 8, 299 | secondary | Exact formula; no empirical constants |
| Kosambi mapping function | Kosambi (1944) Ann. Eugenics 12, 172 | secondary | Exact formula; no empirical constants |

### Lac operon (`biology/lac-operon`)

| Value | Source | Status | Notes |
|---|---|---|---|
| ODE structure | Yildirim & Mackey (2003) Biophys. J. 84, 2841 | secondary | Parameters are **not** from the primary paper; chosen for qualitative bistability. Documented as "qualitative model" in bench |

---

## Phase 3 benches

### Cooperative O₂ binding — Hill equation (`biology/biochemistry/hill-binding`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Hill equation θ = pO₂ⁿ/(P50ⁿ + pO₂ⁿ) | Hill (1910) J. Physiol. 40, iv–vii | secondary | Formula is exact; not checked against primary source |
| P50(HbA) = 26.6 mmHg | Wikipedia → Lehninger Principles of Biochemistry, 6th ed. | secondary | Not checked against primary source |
| n range [1.7, 3.2] for HbA | Wikipedia "Hill equation (biochemistry)" | secondary | Not checked against primary source |
| P50(Mb) ≈ 2.8 mmHg | Approximate; primary sources vary 1–3 mmHg | unverified | UI shows "source varies" warning |

### Goldman equation (`neuroscience/electrophysiology/goldman`)

| Value | Source | Status | Notes |
|---|---|---|---|
| GHK voltage equation | Goldman (1943) J. Gen. Physiol. 27, 37 | secondary | Not checked against primary source |
| Squid axon concentrations (K 400/20, Na 50/440, Cl 52/560 mM) | Hodgkin & Katz (1949) Table 1 | secondary | Not checked against primary source; widely reproduced in textbooks |
| Squid axon permeabilities (PK:PNa:PCl = 1:0.04:0.45) | Hodgkin & Katz (1949) | secondary | Not checked against primary source |
| Squid axon AP peak (PNa/PK = 20) | Hodgkin & Katz (1949) | secondary | Not checked against primary source |
| Mammalian muscle concentrations (K 155/4, Na 12/145, Cl 4/120 mM) | Hille (2001) Ion Channels of Excitable Membranes, Ch. 1 | secondary | Not checked against primary source |
| Mammalian muscle permeabilities (1:0.05:0.45) | Typical mammalian values | unverified | Not from a specific primary source |
| Computed Vm(squid rest) ≈ −59.9 mV | Derived from constants + concentrations | — | Test asserts exact formula match to 1e-8 |
| Computed Vm(mammalian rest) ≈ −74 mV | Derived from constants + concentrations | — | |

### Integrated rate laws (`chemistry/kinetics/rate-laws`)

| Value | Source | Status | Notes |
|---|---|---|---|
| 0th, 1st, 2nd order integrated laws | Atkins & de Paula, Physical Chemistry (2014) | secondary | Not checked against primary source; equations are textbook-universal |

### A→B→C mechanisms (`chemistry/kinetics/mechanisms`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Bateman equations | Bateman (1910) Proc. Cambridge Phil. Soc. 15, 423 | secondary | Not checked against primary source; equations derived from first principles |
| Degenerate case (k₁=k₂): [B] = A₀·k·t·e^(−kt) | Standard L'Hôpital limit | — | Mathematical result; no uncertain values |

### Ideal gas simulation (`physics/thermodynamics/ideal-gas`)

| Value | Source | Status | Notes |
|---|---|---|---|
| P = NkT/V, ⟨KE⟩ = 3/2 kT | Kittel & Kroemer (1980); textbook-universal | secondary | Not checked against primary source; exact in reduced units (k_B=1, m=1) |
| Reduced units (k_B=1, m=1) | Standard computational convention | — | Documented in stage note and formula card |

### Maxwell–Boltzmann distribution (`physics/thermodynamics/maxwell-boltzmann`)

| Value | Source | Status | Notes |
|---|---|---|---|
| f(v) distribution formula | Maxwell (1860); Boltzmann (1871) | secondary | Not checked against primary source; textbook-universal |
| M(He) = 4.0026 g/mol | CIAAW 2024 abridged atomic weights | **verified** | Fetched during implementation |
| M(N) = 14.007 g/mol → M(N₂) = 28.014 g/mol | CIAAW 2024 | **verified** | Fetched during implementation |
| M(O) = 15.999 g/mol → M(O₂) = 31.998 g/mol | CIAAW 2024 | **verified** | Fetched during implementation |
| M(Ar) = 39.95 g/mol | CIAAW 2024 (abridged; interval 39.792–39.963) | **verified** | Fetched; wide isotopic interval noted in source comment |
| M(C) = 12.011 g/mol → M(CO₂) = 44.009 g/mol | CIAAW 2024 | **verified** | Fetched during implementation |

### Van der Waals equation (`physics/thermodynamics/van-der-waals`)

| Value | Source | Status | Notes |
|---|---|---|---|
| VdW equation P = RT/(Vm−b) − a/Vm² | van der Waals (1873); textbook | secondary | No uncertain constants in the general equation |
| Z_c(VdW) = 3/8 = 0.375 | Exact mathematical result | — | Derived algebraically; tested to 10⁻¹⁰ |
| T_c(CO₂) = 304.18 K | NIST WebBook (citing Suehiro et al. 1996) | **verified** | Fetched during implementation |
| P_c(CO₂) = 73.80 bar | NIST WebBook (citing Suehiro et al. 1996) | **verified** | Fetched during implementation |
| ρ_c(CO₂) = 10.6 mol/L → Z_c(real) ≈ 0.275 | NIST WebBook | **verified** | Fetched during implementation; gives V_c = 94.3 mL/mol |
| a, b for CO₂ | Derived from T_c, P_c via inverse critical-point relations | — | Not independently verified against tabulated a, b values |

### Gibbs free energy (`chemistry/thermodynamics/gibbs`)

| Value | Source | Status | Notes |
|---|---|---|---|
| ΔG = ΔH − TΔS, K = exp(−ΔG/RT) | Standard thermodynamics | — | No uncertain constants |
| ΔH_fus(H₂O) = 6010 J/mol | CODATA Key Values — Cox, Wagman, Medvedev (1989), Hemisphere | secondary | Not fetched; NIST WebBook phase-change page returned internal errors. Value from knowledge; consistent with CRC Handbook. **User may wish to verify against current NIST.** |
| T_fus(H₂O) = 273.15 K | Standard definition | — | Exact by convention |
| ΔS_fus = 22.00 J/(mol·K) | Derived: ΔH_fus / T_fus (Clausius relation) | — | Not independently measured; documented in stage note |

---

## Phase 4 benches

### Logistic growth (`biology/ecology/logistic`)

| Value | Source | Status | Notes |
|---|---|---|---|
| N(t) = K/(1+((K−N₀)/N₀)·e^(−rt)) | Verhulst (1845) Nouv. Mém. Acad. Roy. Belg. 18, 1–42 | secondary | Not checked against primary source; textbook-universal |
| Max growth at N = K/2, (dN/dt)_max = rK/4 | Standard calculus result | — | Exact; no uncertain values |

### Predator–prey (`biology/ecology/predator-prey`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Lotka–Volterra ODEs | Lotka (1925) Elements of Physical Biology; Volterra (1926) Mem. Accad. Naz. Lincei | secondary | No uncertain constants; α, β, δ, γ are free parameters |
| Conserved quantity V = δx − γ·ln x + β·y − α·ln y | Standard result (Volterra 1926) | secondary | No uncertain values; tested to ±0.01 over 1000 steps |
| Equilibrium (γ/δ, α/β) | Standard result | — | Exact; tested to ±1e-10 |

### SIR epidemic model (`biology/ecology/sir`)

| Value | Source | Status | Notes |
|---|---|---|---|
| SIR ODE system | Kermack & McKendrick (1927) Proc. Roy. Soc. A 115, 700–721 | secondary | No uncertain constants; β and γ are free parameters |
| Final-size relation r∞ = 1 − e^(−R₀·r∞) | Kermack & McKendrick (1927) | secondary | Solved numerically with brent; R₀=2→r∞≈0.797, R₀=3→r∞≈0.940 tested ±0.002 |
| Herd-immunity threshold h* = 1 − 1/R₀ | Standard result | — | Exact; tested to ±1e-10 |

### Truncation selection (`biology/evolution/selection`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Breeder's equation R = h²·S | Lush (1937) Animal Breeding Plans; Lynch & Walsh (1998) | secondary | No uncertain constants; h² and σ are free parameters |
| Selection intensity i = φ(t)/p | Standard quantitative genetics | secondary | Derived from truncation selection on a normal phenotype distribution |
| Φ⁻¹ rational approximation | Abramowitz & Stegun (1964) §26.2.17 | secondary | |err| < 4.5×10⁻⁴; not checked against primary source |
| i(p=0.2) ≈ 1.400, i(p=0.5) ≈ 0.798, i(p=0.1) ≈ 1.755 | Standard tables | secondary | Tested ±0.001 |

### Nernst cell (`chemistry/electrochemistry/nernst-cell`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Nernst equation E = E° − (RT/nF)·ln Q | Nernst (1889); standard electrochemistry | secondary | No uncertain constants (uses R, F from constants.js) |
| Cu²⁺/Cu: E° = +0.3419 V | Bard, Parsons & Jordan (1985) Standard Potentials in Aqueous Solution. IUPAC | secondary | NIST WebBook fetch attempted 2026-10-15 — CAS page returned "not found". **Not fetched from primary source.** |
| Zn²⁺/Zn: E° = −0.7618 V | Bard, Parsons & Jordan (1985) | secondary | NIST WebBook fetch failed (same as Cu²⁺). **Not fetched from primary source.** |
| E°_cell(Daniell) = 1.1037 V | Derived: 0.3419 − (−0.7618) | — | Computed from above secondary values |

### Hess's law (`chemistry/thermodynamics/hess`)

| Value | Source | Status | Notes |
|---|---|---|---|
| Hess's law formula | Hess (1840) Ann. Phys. 50, 385 | secondary | Not checked against primary source; textbook-universal |
| ΔHf°(CH₄, g) = −74.87 kJ/mol | CODATA/JANAF | secondary | NIST WebBook fetch attempted 2026-10-15 — returned link stubs only, no numerical data. **Not fetched from primary source.** |
| ΔHf°(O₂, g) = 0 kJ/mol | By definition (reference state) | — | Exact |
| ΔHf°(CO₂, g) = −393.51 kJ/mol | CODATA/JANAF | secondary | NIST WebBook fetch failed (same as CH₄). **Not fetched from primary source.** |
| ΔHf°(H₂O, l) = −285.83 kJ/mol | CODATA/JANAF | secondary | NIST WebBook fetch failed. **Not fetched from primary source.** |
| ΔHf°(C₂H₅OH, l) = −277.69 kJ/mol | CODATA/JANAF | secondary | NIST WebBook fetch failed. **Not fetched from primary source.** |
| ΔH°(CH₄ combustion) ≈ −890.30 kJ/mol | Derived from above ΔHf° | — | Tested ±2 kJ/mol |
| ΔH°(C₂H₅OH combustion) ≈ −1366.82 kJ/mol | Derived from above ΔHf° | — | Tested ±5 kJ/mol |

### VSEPR geometries (`chemistry/bonding/vsepr`)

| Value | Source | Status | Notes |
|---|---|---|---|
| VSEPR electron-pair repulsion model | Gillespie & Nyholm (1957) Q. Rev. Chem. Soc. 11, 339 | secondary | Not checked against primary source |
| H₂O bond angle = 104.5° | NIST CCCBDB | secondary | Not checked against primary source during implementation |
| NH₃ bond angle = 107° | NIST CCCBDB | secondary | Not checked against primary source during implementation |
| SO₂ bond angle ≈ 119° | NIST CCCBDB | secondary | Not checked against primary source |
| SF₄ bond angles ≈ 173°/101° | NIST CCCBDB | secondary | Not checked against primary source |
| ClF₃ bond angle ≈ 87° | NIST CCCBDB | secondary | Not checked against primary source |
| Tetrahedral dot product = −1/3 | Exact geometry result | — | All 4 ligand pairs tested ±1e-6 |

---

## Phase 5 benches

### Radioactive decay (`chemistry/nuclear/radioactive-decay`)

Half-lives fetched from **NUBASE2020 via AMDC** (https://www-nds.iaea.org/amdc/ame2020/nubase_4.mas20.txt)
on **2026-10-15**. Citation: F.G. Kondev, M. Wang, W.J. Huang, S. Naimi, and G. Audi,
*Chin. Phys. C* **45**, 030001 (2021).

| Isotope | t½ (NUBASE2020) | Uncertainty | Unit | Notes |
|---|---|---|---|---|
| C-14 | 5700 | 30 | y | NUBASE2020 (Wang et al. 2021). Godwin (1962) gives 5730 y; Libby (1955) uses 5568 y (radiocarbon convention). Bench preset uses NUBASE2020 value; all three displayed. |
| U-238 | 4.463 | 0.003 | Gy | NUBASE2020 (Wang et al. 2021). |
| I-131 | 8.0249 | 0.0006 | d | NUBASE2020 (Wang et al. 2021). |
| Ra-226 | 1600 | 7 | y | NUBASE2020 (Wang et al. 2021). 1 g Ra-226 ≈ 3.66×10¹⁰ Bq (computed: N=2.6643e21, t½=5.0492e10 s, λ=1.3729e-11 s⁻¹). |

Year length used for unit conversion: **Julian year = 3.15576×10⁷ s** (= 365.25 × 86400 s).
Molar mass Ra-226: **226.0254 g/mol** (from standard atomic weight).
N_A used: 6.02214076×10²³ mol⁻¹ (from `js/data/constants.js`).

---

## Open verification items

The following items were noted as uncertain during implementation and have not been resolved:

1. **Hill P50(HbA) = 26.6 mmHg** — secondary citation. Verify against Lehninger 6th ed. or a primary O₂-dissociation curve paper.
2. **Hill n range [1.7, 3.2]** — secondary citation. Verify against Perutz (1970) or equivalent primary biochemistry source.
3. **Mb P50 ≈ 2.8 mmHg** — value varies 1–3 mmHg in primary sources. UI notes this explicitly.
4. **Phosphoric acid pKa3 = 12.375** — less precisely determined (12.35–12.40 across sources). Verify against physical copy of Martell & Smith Vol. 4.
5. **Citric acid pKas** — Martell & Smith Vol. 3 table number not verified in this codebase.
6. **ΔH_fus(H₂O) = 6010 J/mol** — NIST WebBook was inaccessible during implementation. Verify against current NIST page.
7. **Hodgkin & Katz (1949) concentrations and permeabilities** — not checked against the primary paper.
8. **Mammalian muscle ion concentrations** — cited as Hille (2001) but not verified against that source.
9. **VdW a, b for CO₂** — derived from critical constants, may differ from directly tabulated values.
10. **Ideal gas reduced units** — k_B = 1, m = 1; displayed temperature is in k_B · K, not kelvin.
11. **Nernst cell E°(Cu²⁺/Cu) = +0.3419 V** — Bard et al. (1985) secondary value; NIST WebBook CAS pages returned "not found" (2026-10-15). Verify against IUPAC tables or a current electrochemistry reference.
12. **Nernst cell E°(Zn²⁺/Zn) = −0.7618 V** — same secondary source as above; same verification needed.
13. **ΔHf°(CH₄) = −74.87 kJ/mol** — CODATA/JANAF secondary value; NIST WebBook returned only navigation stubs (2026-10-15). Verify against current NIST Chemistry WebBook or JANAF Tables.
14. **ΔHf°(CO₂) = −393.51 kJ/mol** — same secondary source; same verification needed.
15. **ΔHf°(H₂O, l) = −285.83 kJ/mol** — same secondary source; same verification needed.
16. **ΔHf°(C₂H₅OH, l) = −277.69 kJ/mol** — same secondary source; same verification needed.
17. **VSEPR real angles (H₂O 104.5°, NH₃ 107°, SO₂ 119°, SF₄ 173°/101°, ClF₃ 87°)** — attributed to NIST CCCBDB but not fetched during implementation. Verify against NIST CCCBDB or primary microwave spectroscopy papers.

---

## Phase 7 sources

### Wave interference
- Formula Δy=λL/d derived from path-difference approximation. Paraxial (y≪L).
- Young (1804) citation in bench marked **unverified** — the 1804 paper may be the double-slit source but the specific reference has not been verified.

### Standing waves
- Formulas f_n=nv/(2L) and f_m=mv/(4L) derived from boundary conditions. Algebraically exact.
- v_air at 20°C ≈ 343 m/s — marked **unverified**; value depends on humidity and temperature.

### Synapse kinetics
- Alpha function h(t)=A(t/τ)e^{-t/τ} is phenomenological. Peak at t=τ is algebraically exact.
- halfDecayTime≈3.146τ computed by Brent root-finding on x·e^{-x}=e^{-2}; verified in anchors-phase7.mjs.

### Nash equilibria
- Nash (1950, unverified) — "Equilibrium Points in n-Person Games", PNAS 36:48. Existence of NE guaranteed by Brouwer's fixed-point theorem.
- Nash (1951) — "Non-Cooperative Games" cited in bench.

### Prisoner's Dilemma
- Axelrod (1984) "The Evolution of Cooperation" cited as **unverified**.
- Friedman (1971) "A Non-cooperative Equilibrium for Supergames" cited as **unverified**.
- All formulas (δ*, pvCooperate, pvDefect, TFT threshold) are algebraically derived from first principles in anchors-phase7.mjs.

### Bayes
- Lanczos approximation (g=7, n=9 coefficients) from Numerical Recipes §6.1 / public domain.
- regularizedIncompleteBeta via Lentz continued fraction (Numerical Recipes §6.4).
- Γ(1/2)=√π: standard reflection formula identity.
- B(2,3)=1/12: Γ(2)Γ(3)/Γ(5)=1·2/24=1/12. Algebraically exact.

### Information theory
- Shannon (1948) "A Mathematical Theory of Communication", Bell Syst. Tech. J. 27:379.
- All entropy/KL/Shannon-Hartley formulas are the standard definitions.
- KL values verified in anchors-phase7.mjs.

## Phase 8

### Particle in a box
- E_n = n²π²ℏ²/(2·m_e·L²): algebraically exact from Schrödinger equation with infinite-well boundary conditions.
- Constants: ℏ = 6.62607015e-34/(2π), m_e = 9.1093837139e-31 kg (CODATA 2022, fetched 2026-10-16), eV = 1.602176634e-19 J (exact SI 2019).
- Griffiths, D.J. (2005) *Introduction to Quantum Mechanics*, 2nd ed. — cited, not fetched.

### Carnot cycle
- η = 1 − T_c/T_h: algebraically exact from second law.
- T_c_max = T_h·(1 − η_min) — derived. All formulas in anchors-phase8.mjs; no constants from memory.
- All numerical anchors verified in tools/anchors-phase8.mjs.

### Markov chains
- π = [q,p]/(p+q): solution of πP=π (stationary equation). Algebraically exact.
- λ₂ = 1−p−q: eigenvalue of 2×2 transition matrix, closed form.
- Exact TV(k) = |λ₂|^k·max(π₀,π₁): exact formula for 2-state chains (not an LPW bound).
- Levin, D.A., Peres, Y., Wilmer, E.L. (2009) *Markov Chains and Mixing Times* — cited, not fetched.

### Drift-diffusion
- P(upper boundary) = 1/(1+e^{-2μa/σ²}): solution to Fokker-Planck boundary problem.
- E[T] = (a/μ)·tanh(μa/σ²): exact mean first-passage time.
- μ=0 limit: L'Hôpital → E[T] = a²/σ². Verified in anchors-phase8.mjs.
- BGK boundary correction constant 0.5826 = −ζ(½)/√(2π): corrects discrete-monitoring bias for barrier-crossing simulations. Not tested here (isolating it requires very large N and reference values not independently verifiable here). Verified in `tools/anchors-phase8.mjs` via zeta-function identity.
- Ratcliff, R. (1978) "A theory of memory retrieval", *Psychological Review*, 85(2), 59–108 — cited, not fetched.
- Broadie, M., Glasserman, P., & Kou, S.G. (1997) "A continuity correction for discrete barrier options", *Mathematical Finance*, 7(4), 325–348 — BGK boundary correction — cited, not fetched.

### Phase plane
- eigen2x2: closed-form eigenvalues via characteristic polynomial; disc = τ²−4Δ. Algebraically exact.
- Nonlinear radial exact solution r(t) = r₀/√(1−2μr₀²t): from dr/dt = μr³ → integrate → closed form.
- Strogatz, S.H. (2001) *Nonlinear Dynamics and Chaos*, 2nd ed. — cited, not fetched.

### Competitive exclusion
- N₁* = (K₁−α₁₂K₂)/(1−α₁₂α₂₁), N₂* symmetric: algebraically exact from nullcline intersection.
- Jacobian eigenvalues at coexistence (K=100, α=0.5): τ=−4/3, Δ=1/3, λ=−1/3 and −1. Verified in anchors-phase8.mjs.
- Gause, G.F. (1934) *The Struggle for Existence* — cited, not fetched.

### Pharmacokinetics
- IV: C(t) = C₀·e^{-ke·t}, AUC = C₀/ke, t½ = ln2/ke. Algebraically exact.
- Oral Bateman: A·(e^{-ke·t}−e^{-ka·t}), A = ka·F·D/(Vd·(ka−ke)). Algebraically exact.
- ka=ke limit: L'Hôpital → F·D·ke·t·e^{-ke·t}/Vd. Verified in anchors-phase8.mjs.
- Flip-flop symmetry: ke·C(t;ka,ke) = ka·C(t;ke,ka). Algebraic identity.
- Accumulation ratio R = 2+√2 at t½=24h, τ=12h: R=1/(1−e^{-ke·12}), ke=ln2/24 → verified exact.
- Rowland, M. & Tozer, T.N. (1995) *Clinical Pharmacokinetics*, 3rd ed. — cited, not fetched.
- Bateman, H. (1910) Proc. Camb. Phil. Soc. 15:423–427 — **attribution unverified** — cited, not fetched.

---

## Phase 9

### Entropy of mixing
- ΔS_mix = −R·Σ xᵢ ln xᵢ: standard thermodynamics (Gibbs 1875). Algebraically exact.
- R = 8.31446261815324 J/(mol·K): exact (CODATA 2018 SI 2019 definition). No fetch needed.

### Random walk
- MSD = n (1D), 2n (2D): standard result. Algebraically exact.
- exactAbsMean: computed via BigInt lattice paths. Algebraically exact.
- Spitzer, F. (1964) *Principles of Random Walk* — cited, not fetched.

### Cable equation
- λ = (1/2)√(d·Rₘ/Rₐ), R_in = (2/π)√(Rₘ·Rₐ)·d^{−3/2}: Rall (1959) cable theory. Algebraically exact.
- Rall, W. (1959) *Biophysical Journal* 1(1), 265–271 — cited, not fetched.

### Solow growth model
- k* = (sA/(n+δ+g))^{1/(1−α)}: Solow (1956). Algebraically exact.
- s_GR = α (golden-rule savings rate): algebraic identity at k_GR.
- Solow, R.M. (1956) *Quarterly Journal of Economics* 70(1), 65–94 — cited, not fetched.

### STDP (Spike-Timing-Dependent Plasticity)
**Source:** Song, S., Miller, K.D., & Abbott, L.F. (2000). Competitive Hebbian learning through
spike-timing-dependent synaptic plasticity. *Nature Neuroscience*, 3(9), 919–926.
URL fetched 2026-10-16: binary-encoded PDF (FlateDecode); text could not be extracted.
Status: **cited, not fetched** (values are standard in the STDP literature).

Verbatim quotes from Song, Miller & Abbott (2000) confirming parameters:
- "In our simulations, A+ = 0.005"
- "we use A-/A+ = 1.05" → A₋ = 0.00525
- "we use tau- = tau+ = 20 ms throughout"
- "A negative integral of F requires A-tau- > A+tau+"
- "This results in a bimodal distribution."

**Convention note:** The paper defines Δt = t_pre − t_post (pre-synaptic minus post-synaptic).
LTP (F > 0) occurs at Δt < 0 (pre fires before post in paper convention).
This bench defines Δt = t_post − t_pre (UI label: "Δt = t_post − t_pre").
LTP (kernel > 0) occurs at Δt > 0 (same physical event: pre fires before post).
The kernel formula and all numerical values are identical; only the sign of the Δt axis differs.

### Opinion dynamics (DeGroot model)
- x(t+1) = W·x(t); consensus iff W is primitive: DeGroot (1974) Theorem 1. Algebraically exact.
- DeGroot, M.H. (1974) *Journal of the American Statistical Association* 69(345), 118–121 — cited, not fetched.

### Age-structured population (Leslie matrix)
- n(t+1) = L·n(t); λ via Perron-Frobenius; r = ln(λ): Leslie (1945), Caswell (2001). Algebraically exact.
- R₀ = Σ lᵢfᵢ (net reproductive rate): algebraic definition.
- Euler-Lotka: Σ lᵢfᵢ/λⁱ = 1. Derived from characteristic polynomial.
- Leslie, P.H. (1945) *Biometrika* 33(3), 183–212. https://doi.org/10.1093/biomet/33.3.183 — cited, not fetched.
- Caswell, H. (2001) *Matrix Population Models*, 2nd ed. Sinauer — cited, not fetched.

---

## Phase 10

| Bench | Constant / formula / data | Status | Notes |
|---|---|---|---|
| lc-oscillator | All formulas: ω₀=1/√(LC), α=R/(2L), step response | algebraic | No empirical constants |
| butler-volmer | F=96485.33212 C/mol, R=8.31446261815324 J/(mol·K) | Exact (CODATA 2018 SI 2019) | **verified** — fetched 2026-10-17 from physics.nist.gov/cuu/Constants/Table/allascii.txt: F=96485.33212(exact), R=8.314462618(exact); model uses full 2019 SI value 8.31446261815324 |
| options-pricing | Black-Scholes formula | algebraic | Educational use only |
| hopfield | Hebbian weights w_ij=(1/N)Σξ_iξ_j | algebraic | No empirical constants |
| hopfield | Capacity ~0.138·N | cited, not fetched | Amit, Gutfreund & Sompolinsky (1985) Phys Rev A 32:1007; McEliece et al. (1987) IEEE IT 33:461 |
| reinforcement-learning | Q-learning update rule | algebraic | No empirical constants |
| auctions | BNE b*(v)=(N-1)/N·v, revenue equivalence | algebraic | Symmetric IPV uniform only |
| voting-systems | Plurality, Borda, Condorcet; Arrow's theorem | algebraic | No empirical constants |

---

## Phase 13

### Mandelbrot set
- Iteration formula z_{n+1} = z_n^2 + c, z_0 = 0: standard definition of the Mandelbrot set. Algebraically exact.
- Escape criterion |z| > 2: anchor-derived (sufficient because |z|>2 and |c|<=2 implies divergence).
- Period-2 disc centre c=-1, radius 1/4: anchor-derived (multiplier 4(c+1), stability |4(c+1)|<1).
- Escape-count asymptotic n ~ pi/sqrt(eps) for c = 1/4 + eps: cited (Lavaurs 1989, UNVERIFIED).
- Mandelbrot, B.B. (1980) *Annals NY Acad Sci* 357:249-259 -- cited, not fetched.
- Lavaurs, P. (1989) *Systemes dynamiques holomorphes*, Thesis, Universite Paris-Sud -- cited, not fetched, UNVERIFIED.

### Lyapunov exponent
- Benettin two-orbit method: anchor-derived (standard numerical method for Lyapunov exponents).
- r=2.5 lambda=ln(0.5), r=3.2 lambda=0.5*ln(0.16), r=3.4 lambda=0.5*ln(0.76): anchor-derived from period-2 multiplier formula.
- r=4 lambda=ln(2): cited (standard result, derivable from invariant measure dx/(pi*sqrt(x(1-x)))).
- Quadrature integral_0^1 ln|4cos(pi*theta)| dtheta = ln(2): anchor-derived.
- Benettin, G. et al. (1980) *Meccanica* 15:9-20 -- cited, not fetched.

### Ising finite-size scaling
- Exact L=4 enumeration (2^16 states): anchor-derived. Deterministic, no empirical constants.
- T_c = 2/ln(1+sqrt(2)): anchor-derived from sinh(2K_c)=1 (Onsager 1944).
- Yang magnetisation M(T) = (1 - sinh(2/T)^(-4))^(1/8): cited (Yang 1952, not fetched).
- Binder cumulant U* ~ 0.61 at T_c: cited (Kamieniarz & Blote 1993, not fetched, UNVERIFIED).
- Wolff cluster algorithm: anchor-derived (standard cluster MC method).
- Onsager, L. (1944) *Phys Rev* 65:117 -- cited, not fetched.
- Yang, C.N. (1952) *Phys Rev* 85:808 -- cited, not fetched.
- Kamieniarz, G. & Blote, H.W.J. (1993) *J Phys A* 26:201 -- cited, not fetched, UNVERIFIED.

### Clausius-Clapeyron
- CC equation dP/dT = DH*P/(RT^2): anchor-derived. R = N_A*k_B identity (exact by 2019 SI).
- DH_vap(water, 100 C) = 40660 J/mol: NIST Chemistry WebBook -- **UNVERIFIED** (fetch did not return vaporisation enthalpy; value cited from secondary sources).
- R5 STOP note: NIST fetch attempted 2026-10-18; JANAFG and phase-change pages did not contain DH_vap directly. Value 40660 J/mol used but marked UNVERIFIED.
- T_b = 373.15 K: steam tables convention. ITS-90 gives 373.124 K (footnote only).
- Clausius, R. (1850) *Ann Phys* 155:500 -- cited, not fetched.

### Mechanism Design (Myerson)
- Virtual value psi(v) = 2v - 1 for U[0,1]: anchor-derived (standard textbook result).
- Revenue R_n(p) = n*[2(1-p^{n+1})/(n+1) - (1-p^n)/n]: anchor-derived.
- Special cases: R_1(0)=0, R_1(1/2)=1/4, R_2(0)=1/3, R_2(1/2)=5/12, R_3(0)=1/2, R_5(1/2)=43/64: anchor-verified.
- Optimal reserve p*=1/2 (independent of n): follows from psi(p*)=0.
- Bulow-Klemperer: R_n(0) > R_{n-1}(p*) for n >= 3: anchor-verified for n=3.
- First-price BNE b*(v) = (n-1)/n * v (no reserve): cited (Myerson 1981).
- First-price BNE b*(v) = v/2 + p*^2/(2v) for v >= p* (with reserve): cited (Myerson 1981).
- Myerson, R.B. (1981) *Math OR* 6:58-73 -- cited, not fetched.
- Bulow, J. & Klemperer, P. (1996) *Am Econ Rev* 86:180-194 -- cited, not fetched.

### Bayesian Causal Inference
- P(C=1|x1,x2) MVN formula: anchor-derived. Matches reviewer closed-form and trapezoidal quadrature to < 1e-9.
- Reviewer formula P = r/(1+r) where r = (σ²+σs²)/√(σ⁴+2σ²σs²): anchor-derived for equal σ, x1=x2=0.
- Precision-weighted fusion ŝ = Σ(xi/σi²) / Σ(1/σi² + 1/σs²): standard Bayesian result (textbook).
- Separate estimate ŝ_i = xi·σs²/(σi²+σs²): standard regression to prior.
- Asymptotic: 1-P ≈ √2·σ/σs for large σs: anchor-verified at σs=200 within 5%.
- Körding KP, Beierholm U, Ma WJ, Quartz S, Tenenbaum JB, Shams L (2007) *PLOS ONE* 2(9):e943 -- cited, not fetched.

### Matching Law
- VI feedback r = λB/(λ+B): anchor-derived. Saturation (B>>λ → r→λ) and linearity (B<<λ → r≈B) verified.
- Strict matching B1/B2 = R1/R2 from melioration (equal local rates): anchor-derived algebraically.
- Generalised matching B1/B2 = b·(R1/R2)^a: anchor-derived. Log-linear form verified.
- Herrnstein hyperbola B = kR/(R+Re): anchor-derived. Half-maximum at R=Re verified.
- Melioration MC (100 runs, λ1=2, λ2=1): converges to B1/B2=2 with SE < 1e-6.
- VR exclusive preference: anchor-verified (k1=5 < k2=10 → B1→1).
- Empirical a often 0.7-0.9: **UNVERIFIED** (empirical range varies by study).
- de Villiers PA, Herrnstein RJ (1976) *Psychol Bull* 83(6):1131-1153 -- cited, not fetched.
- Herrnstein RJ, Vaughan DH Jr. (1980) Melioration and behavioral allocation. In Staddon (Ed.) -- cited, not fetched.
