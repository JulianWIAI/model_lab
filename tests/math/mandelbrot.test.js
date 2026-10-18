/**
 * Tests for MandelbrotModel.js
 *
 * Formula status: iteration formula -- anchor-derived (standard definition).
 * Escape-count asymptotic -- cited (Lavaurs 1989, UNVERIFIED).
 * Data status: N/A (no external data).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MandelbrotModel } from '../../js/benches/math/dynamics/mandelbrot/MandelbrotModel.js';
import {
  MANDELBROT_EXACT_TOL,
  MANDELBROT_LAVAURS_TOL,
  MANDELBROT_R13_GAP,
} from '../../tools/tolerances.mjs';

const MAX_ITER = 1000;
const m = new MandelbrotModel({ maxIter: MAX_ITER });

// ── Bounded points ──────────────────────────────────────────────────────────

test('mandelbrot: c=0 is in the set (orbit stays at 0)', () => {
  // z_{n+1} = 0^2 + 0 = 0 forever
  const n = m.iterate(0, 0);
  assert.strictEqual(n, MAX_ITER, `c=0 must be bounded: got ${n}`);
});

test('mandelbrot: c=0.25 is on the cardioid boundary (bounded)', () => {
  // c=1/4 is the cusp of the main cardioid. The orbit converges to z=1/2 from below.
  // With finite maxIter=1000, it returns 1000 (bounded).
  const n = m.iterate(0.25, 0);
  assert.strictEqual(n, MAX_ITER, `c=0.25 must be bounded: got ${n}`);
});

test('mandelbrot: c=-2 is in the set (left tip of real axis)', () => {
  // z_0=0, z_1=-2, z_2=4-2=2, z_3=4-2=2 -> fixed at z=2. Bounded.
  const n = m.iterate(-2, 0);
  assert.strictEqual(n, MAX_ITER, `c=-2 must be bounded: got ${n}`);
});

test('mandelbrot: c=-1 is in the set (period-2 disc centre)', () => {
  // c=-1: |c+1|=0 < 1/4, centre of period-2 disc (superstable)
  // Orbit: 0 -> -1 -> 0 -> -1 -> ...
  const n = m.iterate(-1, 0);
  assert.strictEqual(n, MAX_ITER, `c=-1 must be bounded: got ${n}`);
});

// ── Escape points ───────────────────────────────────────────────────────────

test('mandelbrot: c=-2.01 escapes at step 1', () => {
  // z_1 = 0^2 + (-2.01) = -2.01, |z_1| = 2.01 > 2 -> escapes at n=1
  const n = m.iterate(-2.01, 0);
  assert.strictEqual(n, 1, `c=-2.01 should escape at step 1: got ${n}`);
});

test('mandelbrot: c=-0.75+0.1i escapes (known outside M)', () => {
  const n = m.iterate(-0.75, 0.1);
  assert.ok(n < MAX_ITER, `c=-0.75+0.1i should escape: got ${n}`);
});

// ── Period-2 disc tests ─────────────────────────────────────────────────────

test('mandelbrot: c=-1.1 inside period-2 disc (|c+1|=0.1 < 1/4)', () => {
  const n = m.iterate(-1.1, 0);
  assert.strictEqual(n, MAX_ITER, `c=-1.1 must be bounded: got ${n}`);
});

test('mandelbrot: c=-1+0.1i inside period-2 disc (|c+1|=0.1)', () => {
  const n = m.iterate(-1, 0.1);
  assert.strictEqual(n, MAX_ITER, `c=-1+0.1i must be bounded: got ${n}`);
});

// ── Escape-count asymptotic (Lavaurs 1989, CITED NOT FETCHED, UNVERIFIED) ──
// For c = 1/4 + eps (eps > 0 small): n_escape ~ pi / sqrt(eps)
// Tolerance: |n * sqrt(eps) - pi| <= MANDELBROT_LAVAURS_TOL

test('mandelbrot: escape count ~ pi/sqrt(eps) at eps=0.01', () => {
  const eps = 0.01;
  const n = m.iterate(0.25 + eps, 0, 10000);
  const deviation = Math.abs(n * Math.sqrt(eps) - Math.PI);
  assert.ok(deviation <= MANDELBROT_LAVAURS_TOL,
    `eps=0.01: |${n}*sqrt(${eps}) - pi| = ${deviation.toFixed(4)}, must <= ${MANDELBROT_LAVAURS_TOL}`);
});

test('mandelbrot: escape count ~ pi/sqrt(eps) at eps=1e-4', () => {
  const eps = 1e-4;
  const n = m.iterate(0.25 + eps, 0, 100000);
  const deviation = Math.abs(n * Math.sqrt(eps) - Math.PI);
  assert.ok(deviation <= MANDELBROT_LAVAURS_TOL,
    `eps=1e-4: |${n}*sqrt(${eps}) - pi| = ${deviation.toFixed(6)}, must <= ${MANDELBROT_LAVAURS_TOL}`);
});

test('mandelbrot: escape count ~ pi/sqrt(eps) at eps=1e-6', () => {
  const eps = 1e-6;
  const n = m.iterate(0.25 + eps, 0, 1000000);
  const deviation = Math.abs(n * Math.sqrt(eps) - Math.PI);
  assert.ok(deviation <= MANDELBROT_LAVAURS_TOL,
    `eps=1e-6: |${n}*sqrt(${eps}) - pi| = ${deviation.toFixed(6)}, must <= ${MANDELBROT_LAVAURS_TOL}`);
});

// ── R13 mutant: wrong escape radius ─────────────────────────────────────────
// c=-1.9 is in M with R=2 (bounded), but escapes quickly with R=1 (wrong).
// Gap must be >= MANDELBROT_R13_GAP (999).

test('mandelbrot R13: wrong escape radius R=1 vs R=2 at c=-1.9', () => {
  const correct = m.iterate(-1.9, 0, MAX_ITER);
  const wrong = m.iterateWrongRadius(-1.9, 0, MAX_ITER);
  const gap = Math.abs(correct - wrong);

  assert.strictEqual(correct, MAX_ITER,
    `c=-1.9 must be bounded with correct R=2: got ${correct}`);
  assert.ok(wrong < 5,
    `c=-1.9 must escape quickly with wrong R=1: got ${wrong}`);
  assert.ok(gap >= MANDELBROT_R13_GAP,
    `R13 gap = ${gap}, must be >= ${MANDELBROT_R13_GAP}`);
});

// ── R13 mutant: wrong sign in iteration (z^2 - c instead of z^2 + c) ───────

test('mandelbrot R13: wrong sign (z^2 - c) at c=-1 changes result', () => {
  // Correct: z_{n+1} = z^2 + c; c=-1 is bounded (period-2)
  // Mutant: z_{n+1} = z^2 - c = z^2 + 1; c=-1 effectively c=+1
  // z_1 = 1, z_2 = 1+1=2, z_3 = 4+1=5 -> escapes at n=3, gap = 997
  function iterateWrongSign(cRe, cIm, maxIter) {
    let zRe = 0, zIm = 0;
    for (let n = 0; n < maxIter; n++) {
      const zRe2 = zRe * zRe - zIm * zIm - cRe;  // WRONG: -c instead of +c
      const zIm2 = 2 * zRe * zIm - cIm;
      zRe = zRe2;
      zIm = zIm2;
      if (zRe * zRe + zIm * zIm > 4) return n + 1;
    }
    return maxIter;
  }
  const correct = m.iterate(-1, 0);
  const wrong = iterateWrongSign(-1, 0, MAX_ITER);
  assert.strictEqual(correct, MAX_ITER, `correct must be bounded`);
  assert.ok(wrong < MAX_ITER, `wrong-sign mutant must escape: got ${wrong}`);
  // Gap is 997 (correct=1000, wrong=3); require >= 900
  assert.ok(Math.abs(correct - wrong) >= 900,
    `R13 wrong-sign gap = ${Math.abs(correct - wrong)}, must be >= 900`);
});

// ── View bounds ─────────────────────────────────────────────────────────────

test('mandelbrot: viewBounds at default settings', () => {
  const model = new MandelbrotModel();
  const b = model.viewBounds();
  assert.ok(Math.abs(b.reMin - (-2.5)) < MANDELBROT_EXACT_TOL);
  assert.ok(Math.abs(b.reMax - 1.5) < MANDELBROT_EXACT_TOL);
  assert.ok(Math.abs(b.imMin - (-1.5)) < MANDELBROT_EXACT_TOL);
  assert.ok(Math.abs(b.imMax - 1.5) < MANDELBROT_EXACT_TOL);
});

test('mandelbrot: viewBounds zoomed in', () => {
  const model = new MandelbrotModel({ zoom: 2 });
  const b = model.viewBounds();
  // halfW = 2/2 = 1, halfH = 1.5/2 = 0.75
  assert.ok(Math.abs(b.reMin - (-1.5)) < MANDELBROT_EXACT_TOL);
  assert.ok(Math.abs(b.reMax - 0.5) < MANDELBROT_EXACT_TOL);
});
