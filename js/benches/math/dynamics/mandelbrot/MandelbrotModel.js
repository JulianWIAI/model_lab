/**
 * MandelbrotModel -- Mandelbrot set iteration z_{n+1} = z_n^2 + c, z_0 = 0.
 *
 * Escape criterion: |z| > 2 (escape radius R=2).
 * Sufficient because |z|>2 and |c|<=2 implies |z_{n+1}| >= |z_n|^2 - |c| > |z_n|,
 * so the orbit diverges to infinity.
 *
 * Period-2 disc: centred at c=-1, radius 1/4.
 *   Multiplier of period-2 orbit at c: lambda = 4(c+1); stable when |4(c+1)| < 1,
 *   i.e. |c+1| < 1/4.
 *
 * Main cardioid: parametrised by q in unit disc as c = q/2 - q^2/4.
 *   Equivalently c is in the main cardioid iff |1 - sqrt(1 - 4c)| < 1.
 *
 * Escape-count asymptotic (Lavaurs 1989, CITED NOT FETCHED, UNVERIFIED):
 *   For c = 1/4 + eps (eps > 0 small), escape count n ~ pi / sqrt(eps).
 *
 * MLC (Mandelbrot set is locally connected) is an open conjecture.
 *
 * Reference: Mandelbrot (1980) Annals NY Acad Sci 357:249-259.
 * Status: iteration formula -- anchor-derived (standard definition).
 *         Escape-count asymptotic -- cited (Lavaurs 1989, unverified).
 */
export class MandelbrotModel {
  /**
   * @param {object} [opts]
   * @param {number} [opts.maxIter=1000]  maximum iteration count
   * @param {number} [opts.centerRe=-0.5] center of view (real)
   * @param {number} [opts.centerIm=0]    center of view (imaginary)
   * @param {number} [opts.zoom=1]        zoom level (higher = more zoomed in)
   */
  constructor({ maxIter = 1000, centerRe = -0.5, centerIm = 0, zoom = 1 } = {}) {
    this.maxIter = maxIter;
    this.centerRe = centerRe;
    this.centerIm = centerIm;
    this.zoom = zoom;
  }

  /**
   * Iterate z_{n+1} = z_n^2 + c starting from z=0.
   * Returns the escape count n (1-indexed: first n where |z_n|^2 > 4),
   * or maxIter if bounded (did not escape).
   *
   * @param {number} cRe  real part of c
   * @param {number} cIm  imaginary part of c
   * @param {number} [maxIter]  override max iterations
   * @returns {number} escape count or maxIter
   */
  iterate(cRe, cIm, maxIter = this.maxIter) {
    let zRe = 0, zIm = 0;
    for (let n = 0; n < maxIter; n++) {
      const zRe2 = zRe * zRe - zIm * zIm + cRe;
      const zIm2 = 2 * zRe * zIm + cIm;
      zRe = zRe2;
      zIm = zIm2;
      if (zRe * zRe + zIm * zIm > 4) return n + 1;
    }
    return maxIter;
  }

  /**
   * Iterate with wrong escape radius R=1 (for R13 mutant testing).
   * Escapes when |z|^2 > 1 instead of |z|^2 > 4.
   *
   * @param {number} cRe
   * @param {number} cIm
   * @param {number} [maxIter]
   * @returns {number}
   */
  iterateWrongRadius(cRe, cIm, maxIter = this.maxIter) {
    let zRe = 0, zIm = 0;
    for (let n = 0; n < maxIter; n++) {
      const zRe2 = zRe * zRe - zIm * zIm + cRe;
      const zIm2 = 2 * zRe * zIm + cIm;
      zRe = zRe2;
      zIm = zIm2;
      if (zRe * zRe + zIm * zIm > 1) return n + 1;  // WRONG: R=1
    }
    return maxIter;
  }

  /**
   * Compute the view bounds from center/zoom.
   * @returns {{ reMin: number, reMax: number, imMin: number, imMax: number }}
   */
  viewBounds() {
    const halfW = 2 / this.zoom;
    const halfH = 1.5 / this.zoom;
    return {
      reMin: this.centerRe - halfW,
      reMax: this.centerRe + halfW,
      imMin: this.centerIm - halfH,
      imMax: this.centerIm + halfH,
    };
  }

  /**
   * Generate a 2D array of escape counts for rendering.
   * @param {number} width   pixels
   * @param {number} height  pixels
   * @returns {Uint16Array}  flat array width*height
   */
  computeGrid(width, height) {
    const { reMin, reMax, imMin, imMax } = this.viewBounds();
    const grid = new Uint16Array(width * height);
    const dRe = (reMax - reMin) / width;
    const dIm = (imMax - imMin) / height;
    for (let py = 0; py < height; py++) {
      const cIm = imMax - py * dIm;
      for (let px = 0; px < width; px++) {
        const cRe = reMin + px * dRe;
        grid[py * width + px] = this.iterate(cRe, cIm);
      }
    }
    return grid;
  }
}
