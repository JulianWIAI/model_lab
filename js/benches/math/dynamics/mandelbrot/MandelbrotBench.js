/**
 * MandelbrotBench -- Mandelbrot set explorer with escape-time colouring.
 * Controls: zoom slider, maxIter slider. Readouts: center, zoom, maxIter.
 */
import { Bench } from '../../../../core/Bench.js';
import { MandelbrotModel } from './MandelbrotModel.js';
import { MandelbrotView } from './MandelbrotView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class MandelbrotBench extends Bench {
  static meta = {
    id: 'mandelbrot',
    title: 'Mandelbrot set',
    navLabel: 'Mandelbrot set',
    canvasLabel: 'Mandelbrot set: escape-time colouring',
    level: 'university',
    keywords: [
      'Mandelbrot set', 'fractal', 'complex dynamics', 'escape time',
      'Julia set', 'period doubling', 'cardioid', 'iteration',
    ],
    related: ['math/dynamics/logistic-map', 'math/dynamics/phase-plane'],
  };

  static info = {
    formula:
      'z_{n+1} = z_n^2 + c,  z_0 = 0\n' +
      'Escape: |z| > 2  (R=2 sufficient)\n' +
      'Period-2 disc: |c+1| < 1/4\n' +
      'Escape count ~ pi/sqrt(eps) for c = 1/4 + eps (Lavaurs 1989, UNVERIFIED)',
    predict: [
      'Does c = 0 lie in the Mandelbrot set? What is iterate(0, 0)?',
      'What happens to the escape count as c approaches 1/4 from outside on the real axis?',
      'Why is c = -2 in the Mandelbrot set?',
    ],
    breaks: [
      'Bounded/unbounded is a mathematical property; finite maxIter gives an approximation (interior points near the boundary may be misclassified).',
      'Smooth colouring (fractional escape count) is an aesthetic choice, not a mathematical property.',
      'MLC (Mandelbrot set locally connected) is an open conjecture -- not verified.',
    ],
    derive: [
      { text: 'Mandelbrot: c in M iff {z_n = z_{n-1}^2 + c, z_0=0} is bounded.' },
      { text: 'Escape criterion: |z|>2 implies |z_{n+1}| = |z^2+c| >= |z|^2 - |c| > |z|(|z|-2) > 0 for |c| <= 2, so z_n diverges.' },
      { text: 'Parabolic c=1/4: fixed point z*=1/2; orbit converges to 1/2 from below.' },
      { text: 'Period-2: c=-1 gives orbit 0 -> -1 -> 0 -> -1 -> ... Multiplier = 4(c+1) = 0 at c=-1 (superstable).' },
      { text: 'c=-2: z_0=0, z_1=-2, z_2=4-2=2, z_3=4-2=2 -> fixed at z=2. Bounded.' },
    ],
    research: {
      questions: [
        'Why is the main cardioid shaped like a cardioid (heart shape)?',
        'What is the relationship between the Mandelbrot set and Julia sets?',
      ],
      challenge: 'Show that the boundary of the main cardioid is parametrised by c = e^{i*theta}/2 - e^{2i*theta}/4.',
      papers: [
        { authors: 'B.B. Mandelbrot', year: 1980, title: 'Fractal aspects of the iteration of z -> lambda*z(1-z) for complex lambda and z', journal: 'Annals NY Acad Sci 357:249-259' },
        { authors: 'P. Lavaurs', year: 1989, title: 'Systemes dynamiques holomorphes: explosion de points periodiques paraboliques', journal: 'Thesis, Universite Paris-Sud', note: 'CITED NOT FETCHED, UNVERIFIED' },
      ],
    },
    notePlaceholder: 'Try zooming into the boundary near c = -0.75 + 0.1i. What structures do you see?',
  };

  build() {
    this.model = new MandelbrotModel({ maxIter: 200 });
    this.fractalView = new MandelbrotView(this.view);

    this.layout.setStageNote(
      'Black = bounded (in set). Colour = escape time. ' +
      'Period-2 disc at c=-1 (radius 1/4). Main cardioid touches real axis at c=1/4.',
    );

    this.layout.addControl(new Slider({
      id: this.controlId('zoom'),
      label: 'Zoom',
      min: 0.5, max: 100, step: 0.5,
      value: 1,
      format: v => v.toFixed(1) + 'x',
      onInput: (v) => { this.model.zoom = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('maxIter'),
      label: 'Max iterations',
      min: 50, max: 2000, step: 50,
      value: 200,
      format: v => String(v),
      onInput: (v) => { this.model.maxIter = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('centerRe'),
      label: 'Center Re',
      min: -2.5, max: 1.5, step: 0.01,
      value: -0.5,
      format: v => v.toFixed(2),
      onInput: (v) => { this.model.centerRe = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('centerIm'),
      label: 'Center Im',
      min: -1.5, max: 1.5, step: 0.01,
      value: 0,
      format: v => v.toFixed(2),
      onInput: (v) => { this.model.centerIm = v; this._update(); },
    }));

    this._readout = new ReadoutPanel([
      { id: 'center', label: 'Center' },
      { id: 'zoom', label: 'Zoom' },
      { id: 'maxIter', label: 'Max iter' },
    ]);
    this.layout.addReadout(this._readout);
    this._update();
  }

  _update() {
    const m = this.model;
    this._readout.set('center', `${m.centerRe.toFixed(4)} + ${m.centerIm.toFixed(4)}i`);
    this._readout.set('zoom', m.zoom.toFixed(1) + 'x');
    this._readout.set('maxIter', String(m.maxIter));
    this.fractalView.draw(m);
  }

  draw() { this._update(); }
}
