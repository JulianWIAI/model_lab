/**
 * IsingScalingModel -- Ising model exact enumeration (L=4) and Wolff cluster algorithm.
 *
 * T_c = 2/ln(1+sqrt(2)) (Onsager 1944).
 * Yang magnetisation (infinite L, T < T_c): M(T) = (1 - sinh(2/T)^(-4))^(1/8).
 * Binder cumulant: U = 1 - <m^4> / (3 <m^2>^2).
 * Finite-size scaling: <|m|> * L^(beta/nu) = <|m|> * L^(1/8) ~ const at T_c.
 *
 * Note: <m>=0 by symmetry below T_c (spontaneous symmetry breaking);
 * <|m|> > 0 is the order parameter.
 *
 * Reference: Onsager (1944) Phys Rev 65:117; Yang (1952) Phys Rev 85:808.
 * U* ~ 0.61 at T_c: Kamieniarz & Blote (1993), cited not fetched, UNVERIFIED.
 * Status: exact enumeration -- anchor-derived. Yang formula -- cited. T_c -- anchor-derived.
 */

// ── mulberry32 seeded PRNG ───────────────────────────────────────────────
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class IsingScalingModel {
  /**
   * @param {object} [opts]
   * @param {number} [opts.L=8]
   * @param {number} [opts.T=2.27]
   * @param {number} [opts.J=1]
   */
  constructor({ L = 8, T = 2.27, J = 1 } = {}) {
    this.L = L;
    this.T = T;
    this.J = J;
    /** @type {number} */
    this.Tc = 2 / Math.log(1 + Math.sqrt(2));
  }

  /**
   * Exact enumeration for L=4 (2^16 = 65536 states).
   * Returns <|m|>, <m^2>, <m^4>, Binder U, partition function Z.
   * @param {number} T  temperature
   * @returns {{ mAvg: number, m2: number, m4: number, U: number, Z: number }}
   */
  static exactL4(T) {
    const L = 4, N = 16;
    // Build bond list (each pair once, periodic BC)
    const bonds = [];
    for (let r = 0; r < L; r++) {
      for (let c = 0; c < L; c++) {
        const i = r * L + c;
        bonds.push([i, r * L + ((c + 1) % L)]);       // right
        bonds.push([i, ((r + 1) % L) * L + c]);         // down
      }
    }

    let Z = 0, sumAbsM = 0, sumM2 = 0, sumM4 = 0;
    const spins = new Int8Array(N);
    for (let cfg = 0; cfg < (1 << N); cfg++) {
      for (let k = 0; k < N; k++) spins[k] = (cfg >> k) & 1 ? 1 : -1;
      let H = 0;
      for (const [i, j] of bonds) H -= spins[i] * spins[j];
      let mSum = 0;
      for (let k = 0; k < N; k++) mSum += spins[k];
      const m = mSum / N;
      const w = Math.exp(-H / T);
      Z += w;
      sumAbsM += Math.abs(m) * w;
      sumM2 += m * m * w;
      sumM4 += m * m * m * m * w;
    }
    const mAvg = sumAbsM / Z;
    const m2 = sumM2 / Z;
    const m4 = sumM4 / Z;
    const U = 1 - m4 / (3 * m2 * m2);
    return { mAvg, m2, m4, U, Z };
  }

  /**
   * Yang exact magnetisation for infinite L, T < T_c.
   * M(T) = (1 - sinh(2J/kT)^(-4))^(1/8)
   * @param {number} T
   * @param {number} [J=1]
   * @returns {number}
   */
  static yangMagnetisation(T, J = 1) {
    const s = Math.sinh(2 * J / T);
    const s4 = s * s * s * s;
    const arg = 1 - 1 / s4;
    if (arg <= 0) return 0;
    return Math.pow(arg, 1 / 8);
  }

  /**
   * Wolff cluster algorithm with block averaging.
   * @param {number} L     lattice size
   * @param {number} T     temperature
   * @param {number} J     coupling
   * @param {number} nWarmup  warmup sweeps
   * @param {number} nMeasure measurement sweeps
   * @param {number} blockSize  block size for SE estimation
   * @param {number} seed  RNG seed
   * @returns {{ mAvg: number, se: number, nBlocks: number, U: number }}
   */
  static wolff(L, T, J, nWarmup, nMeasure, blockSize, seed) {
    const N = L * L;
    const rng = mulberry32(seed);
    const pAdd = 1 - Math.exp(-2 * J / T);

    const spins = new Int8Array(N);
    for (let i = 0; i < N; i++) spins[i] = rng() < 0.5 ? 1 : -1;

    // Build neighbour list (periodic BC)
    const nbr = new Array(N);
    for (let r = 0; r < L; r++) {
      for (let c = 0; c < L; c++) {
        const i = r * L + c;
        nbr[i] = [
          ((r - 1 + L) % L) * L + c,
          ((r + 1) % L) * L + c,
          r * L + ((c - 1 + L) % L),
          r * L + ((c + 1) % L),
        ];
      }
    }

    const blockMeans = [];
    const blockM2 = [];
    const blockM4 = [];
    let blockSum = 0, blockSumM2 = 0, blockSumM4 = 0, blockCount = 0;

    const totalSweeps = nWarmup + nMeasure;
    for (let sweep = 0; sweep < totalSweeps; sweep++) {
      // One Wolff cluster step
      const seedSpin = Math.floor(rng() * N);
      const clusterSpin = spins[seedSpin];
      const cluster = [seedSpin];
      const inCluster = new Uint8Array(N);
      inCluster[seedSpin] = 1;
      let qi = 0;
      while (qi < cluster.length) {
        const cur = cluster[qi++];
        for (const nb of nbr[cur]) {
          if (!inCluster[nb] && spins[nb] === clusterSpin && rng() < pAdd) {
            inCluster[nb] = 1;
            cluster.push(nb);
          }
        }
      }
      for (const i of cluster) spins[i] = -spins[i];

      if (sweep >= nWarmup) {
        let m = 0;
        for (let i = 0; i < N; i++) m += spins[i];
        m /= N;
        const am = Math.abs(m);
        blockSum += am;
        blockSumM2 += am * am;
        blockSumM4 += am * am * am * am;
        blockCount++;
        if (blockCount === blockSize) {
          blockMeans.push(blockSum / blockSize);
          blockM2.push(blockSumM2 / blockSize);
          blockM4.push(blockSumM4 / blockSize);
          blockSum = 0;
          blockSumM2 = 0;
          blockSumM4 = 0;
          blockCount = 0;
        }
      }
    }

    const nBlocks = blockMeans.length;
    if (nBlocks === 0) return { mAvg: 0, se: Infinity, nBlocks: 0, U: 0 };
    const mean = blockMeans.reduce((a, b) => a + b, 0) / nBlocks;
    const v = blockMeans.reduce((a, b) => a + (b - mean) ** 2, 0) / (nBlocks - 1);
    const se = Math.sqrt(v / nBlocks);

    const m2Avg = blockM2.reduce((a, b) => a + b, 0) / nBlocks;
    const m4Avg = blockM4.reduce((a, b) => a + b, 0) / nBlocks;
    const U = m2Avg > 0 ? 1 - m4Avg / (3 * m2Avg * m2Avg) : 0;

    return { mAvg: mean, se, nBlocks, U };
  }
}
