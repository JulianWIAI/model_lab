/**
 * PerceptronModel — Rosenblatt (1958) perceptron classifier.
 *
 * Algorithm:
 *   Predict: ŷ = sign(w·x̃); sign(0) = +1 (positive convention)
 *   Update on mistake: w ← w + η·y·x̃
 *
 * Convergence bound (Novikoff 1962):
 *   mistakes ≤ (R/γ)²  where R = max‖x̃‖, γ = min margin of optimal w
 *
 * Scale invariance: η > 0 doesn't change the number of mistakes.
 *
 * Science limits (before numerical limits):
 *   1. Linear separability required: does not converge on XOR or non-separable data.
 *   2. Single-layer: no hidden units; cannot learn nonlinear decision boundaries.
 *   3. Batch-free: online (one-sample-at-a-time) update only.
 *   4. Binary labels only: y ∈ {−1, +1}; no soft probabilities.
 *
 * References:
 *   Rosenblatt, F. (1958). Psychological Review 65(6):386–408.
 *   Novikoff, A. B. J. (1962). Symposium on the Mathematical Theory of Automata.
 */

export class PerceptronModel {
  /**
   * @param {{
   *   eta?: number,
   *   maxEpochs?: number,
   *   initialWeights?: 'zero' | 'seeded-random' | 'bias-offset',
   *   seed?: number,
   * }} params
   */
  constructor({ eta = 1.0, maxEpochs = 1000, initialWeights = 'zero', seed = 42 } = {}) {
    if (eta <= 0) throw new RangeError(`η must be > 0; got ${eta}`);
    this.eta            = eta;
    this.maxEpochs      = maxEpochs;
    this.initialWeights = initialWeights;
    this.seed           = seed;
    this.w         = null;   // set by train()
    this.trace     = [];     // weight after each mistake
    this.converged = false;
    this.epochs    = 0;
    this.totalMistakes = 0;
  }

  /**
   * Train on dataset.
   * @param {number[][]} data    array of feature vectors (all same length d)
   * @param {number[]}   labels  array of ±1 labels
   */
  train(data, labels) {
    if (data.length !== labels.length) throw new RangeError('data and labels length mismatch');
    if (data.length === 0) throw new RangeError('empty dataset');
    const d = data[0].length;
    for (const x of data) {
      if (x.length !== d) throw new RangeError('all samples must have the same dimension');
    }
    for (const y of labels) {
      if (y !== 1 && y !== -1) throw new RangeError(`labels must be ±1; got ${y}`);
    }

    const n = data.length;
    const dAug = d + 1;   // augmented with bias
    // Initialise weights according to initialWeights option
    this.w = this._initWeights(dAug);
    this.trace = [];
    this.totalMistakes = 0;
    this.converged = false;
    this.epochs = 0;

    for (let ep = 0; ep < this.maxEpochs; ep++) {
      this.epochs = ep + 1;
      let epMistakes = 0;
      for (let i = 0; i < n; i++) {
        const x = [...data[i], 1.0];    // augment with bias
        const dot = x.reduce((s, xi, j) => s + this.w[j] * xi, 0);
        const yhat = dot >= 0 ? 1 : -1; // sign(0) = +1
        if (yhat !== labels[i]) {
          epMistakes++;
          this.totalMistakes++;
          for (let j = 0; j < dAug; j++) {
            this.w[j] += this.eta * labels[i] * x[j];
          }
          this.trace.push([...this.w]);
        }
      }
      if (epMistakes === 0) {
        this.converged = true;
        break;
      }
    }
    return this;
  }

  /** Initialise weight vector according to initialWeights option. */
  _initWeights(dAug) {
    if (this.initialWeights === 'zero') {
      return new Array(dAug).fill(0);
    }
    if (this.initialWeights === 'seeded-random') {
      // Mulberry32 seeded RNG: weights in [−0.5, 0.5] scaled by η
      let s = this.seed >>> 0;
      const rng = () => {
        s = (s + 0x6D2B79F5) | 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      return Array.from({ length: dAug }, () => (rng() - 0.5) * this.eta);
    }
    if (this.initialWeights === 'bias-offset') {
      // All weights 0 except bias = +1·η
      const w = new Array(dAug).fill(0);
      w[dAug - 1] = this.eta;
      return w;
    }
    return new Array(dAug).fill(0);
  }

  /**
   * Predict label for a single sample.
   * @param {number[]} x  feature vector (not augmented)
   * @returns {1|-1}
   */
  predict(x) {
    if (!this.w) throw new Error('Model not trained yet');
    const xAug = [...x, 1.0];
    const dot  = xAug.reduce((s, xi, j) => s + this.w[j] * xi, 0);
    return dot >= 0 ? 1 : -1;
  }

  /**
   * Novikoff bound: (R/γ)² for a given dataset and optimal separator.
   * @param {number[][]} data
   * @param {number[]}   labels
   * @param {number[]}   wStar   optimal weight vector (not augmented except last = bias)
   * @returns {number}
   */
  static novikoffBound(data, labels, wStar) {
    const wNorm  = Math.sqrt(wStar.reduce((s, w) => s + w * w, 0));
    const augData = data.map(x => [...x, 1.0]);
    const margins = augData.map((x, i) => {
      const wx = wStar.reduce((s, wj, j) => s + wj * x[j], 0);
      return labels[i] * wx / wNorm;
    });
    const gamma = Math.min(...margins);
    const R = Math.max(...augData.map(x => Math.sqrt(x.reduce((s, xi) => s + xi * xi, 0))));
    if (gamma <= 0) return Infinity;  // not linearly separable
    return (R / gamma) ** 2;
  }
}
