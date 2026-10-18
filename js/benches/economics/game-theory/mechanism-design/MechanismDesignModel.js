/**
 * MechanismDesignModel -- Myerson optimal auction for n symmetric IPV bidders U[0,1].
 *
 * Virtual value: psi(v) = 2v - 1 (for U[0,1]).
 * Optimal reserve: p* = 1/2 (where psi = 0), regardless of n.
 *
 * Revenue formula for n bidders with reserve p:
 *   R_n(p) = n * [2(1 - p^{n+1})/(n+1) - (1 - p^n)/n]
 *
 * Special cases:
 *   R_1(0) = 0, R_1(1/2) = 1/4
 *   R_2(0) = 1/3, R_2(1/2) = 5/12
 *   R_3(0) = 1/2
 *   R_5(1/2) = 43/64 = 0.671875
 *
 * Bulow-Klemperer: R_n(0) > R_{n-1}(p*) for n >= 3.
 *
 * First-price BNE (no reserve): b*(v) = (n-1)/n * v.
 * First-price BNE (reserve p*): b*(v) = v/2 + p*^2/(2v) for v >= p*.
 *
 * Reference: Myerson (1981) Math OR 6:58-73.
 * Status: R_n(p) -- anchor-derived. BNE -- cited (Myerson 1981). Bulow-Klemperer -- cited.
 */

// mulberry32 seeded PRNG
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class MechanismDesignModel {
  /**
   * @param {object} [opts]
   * @param {number} [opts.n=2]  number of bidders
   * @param {number} [opts.reserve=0]  reserve price
   */
  constructor({ n = 2, reserve = 0 } = {}) {
    this.n = n;
    this.reserve = reserve;
  }

  /** Virtual value for U[0,1]: psi(v) = 2v - 1 */
  static virtualValue(v) { return 2 * v - 1; }

  /**
   * Revenue for n bidders with reserve p (U[0,1]).
   * R_n(p) = n * [2(1 - p^{n+1})/(n+1) - (1 - p^n)/n]
   * @param {number} p  reserve price
   * @param {number} n  number of bidders
   * @returns {number}
   */
  static revenue(p, n) {
    const term1 = 2 * (1 - Math.pow(p, n + 1)) / (n + 1);
    const term2 = (1 - Math.pow(p, n)) / n;
    return n * (term1 - term2);
  }

  /**
   * Revenue curve: R(p) for p in [0, 1].
   * @param {number} n
   * @param {number} nPts
   * @returns {{ p: number, R: number }[]}
   */
  static revenueCurve(n, nPts = 100) {
    const pts = [];
    for (let i = 0; i <= nPts; i++) {
      const p = i / nPts;
      pts.push({ p, R: MechanismDesignModel.revenue(p, n) });
    }
    return pts;
  }

  /**
   * First-price auction MC (no reserve).
   * BNE: b*(v) = (n-1)/n * v.
   * Revenue = max bid among n bidders (second-price equivalent by revenue equivalence).
   * Actually: revenue = second-highest bid. For first-price, revenue = highest bid.
   * Wait -- in first-price, the winner pays their bid. Revenue = max(b_i).
   * But to match second-price revenue equivalence: E[max b_i] for first-price
   * should equal E[second-highest v_i] for second-price.
   * Actually E[revenue_FP] = E[b*(v_(n))] where v_(n) is highest value.
   * b*(v) = (n-1)/n * v, so E[rev_FP] = (n-1)/n * E[v_(n)] = (n-1)/n * n/(n+1) = (n-1)/(n+1).
   * For n=2: (2-1)/(2+1) = 1/3. Matches second-price.
   *
   * @param {number} n     bidders
   * @param {number} N     MC trials
   * @param {number} seed  RNG seed
   * @returns {{ mean: number, sd: number, se: number }}
   */
  static firstPriceMC(n, N, seed) {
    const rng = mulberry32(seed);
    let sum = 0, sum2 = 0;
    for (let trial = 0; trial < N; trial++) {
      let maxBid = 0;
      for (let i = 0; i < n; i++) {
        const v = rng();
        const bid = ((n - 1) / n) * v;
        if (bid > maxBid) maxBid = bid;
      }
      sum += maxBid;
      sum2 += maxBid * maxBid;
    }
    const mean = sum / N;
    const variance = sum2 / N - mean * mean;
    const sd = Math.sqrt(Math.max(0, variance));
    const se = sd / Math.sqrt(N);
    return { mean, sd, se };
  }

  /**
   * First-price auction MC with reserve p*.
   * BNE for v >= p*: b*(v) = v/2 + p*^2/(2v).
   * Revenue = highest bid if any v_i >= p*, else 0.
   *
   * @param {number} n
   * @param {number} pStar  reserve price
   * @param {number} N
   * @param {number} seed
   * @returns {{ mean: number, sd: number, se: number }}
   */
  static firstPriceReserveMC(n, pStar, N, seed) {
    const rng = mulberry32(seed);
    let sum = 0, sum2 = 0;
    for (let trial = 0; trial < N; trial++) {
      let maxBid = 0;
      for (let i = 0; i < n; i++) {
        const v = rng();
        if (v >= pStar) {
          const bid = v / 2 + pStar * pStar / (2 * v);
          if (bid > maxBid) maxBid = bid;
        }
      }
      sum += maxBid;
      sum2 += maxBid * maxBid;
    }
    const mean = sum / N;
    const variance = sum2 / N - mean * mean;
    const sd = Math.sqrt(Math.max(0, variance));
    const se = sd / Math.sqrt(N);
    return { mean, sd, se };
  }
}
