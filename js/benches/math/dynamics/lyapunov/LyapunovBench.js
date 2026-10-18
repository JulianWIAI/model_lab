/**
 * LyapunovBench -- Lyapunov exponent of the logistic map.
 * Controls: r slider, x0 slider. Readouts: lambda, orbit type.
 */
import { Bench } from '../../../../core/Bench.js';
import { LyapunovModel } from './LyapunovModel.js';
import { LyapunovView } from './LyapunovView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class LyapunovBench extends Bench {
  static meta = {
    id: 'lyapunov',
    title: 'Lyapunov exponent',
    navLabel: 'Lyapunov exponent',
    canvasLabel: 'Lyapunov exponent of the logistic map',
    level: 'university',
    keywords: [
      'Lyapunov exponent', 'chaos', 'logistic map', 'Benettin',
      'sensitivity', 'tent map', 'ergodic', 'dynamical systems',
    ],
    related: ['math/dynamics/logistic-map', 'math/dynamics/mandelbrot'],
  };

  static info = {
    formula:
      'f(x) = r*x*(1-x)\n' +
      'Benettin: lambda = (1/n) * sum ln(|delta_k/delta_0|)\n' +
      'r=4: lambda = ln(2) (exact)\n' +
      'Period-2: lambda = (1/2) * ln|4 + 2r - r^2|',
    predict: [
      'At what value of r does the Lyapunov exponent first become positive?',
      'Why does lambda = ln(2) for both r=4 logistic and the tent map?',
      'What happens to the Benettin method at r=2 (superstable fixed point)?',
    ],
    breaks: [
      'Benettin method requires finite perturbation delta0; numerical collapse possible near superstable orbits.',
      'f\'=0 at x=0.5 causes ln|f\'|=-Inf; Benettin avoids this by using finite differences.',
      'Finite n gives O(1/n) error in the time average.',
    ],
    derive: [
      { text: 'Period-1 stable: x*=1-1/r, f\'(x*)=r(1-2x*)=2-r; lambda=ln|2-r|.' },
      { text: 'Period-2 multiplier: product f\'(x1)*f\'(x2) = -r^2+2r+4; lambda=(1/2)*ln|multiplier|.' },
      { text: 'r=4: conjugacy x=sin^2(pi*theta), map becomes theta->2*theta; |f\'|=2 everywhere, so lambda=ln(2).' },
      { text: 'Quadrature: integral_0^1 ln|4*cos(pi*theta)| dtheta = ln(2) confirms the r=4 result.' },
    ],
    research: {
      questions: [
        'Why is the Lyapunov exponent negative for stable periodic orbits?',
        'How does the Lyapunov exponent relate to entropy production?',
      ],
      challenge: 'Prove that for the tent map with slope s, the Lyapunov exponent is exactly ln|s|.',
      papers: [
        { authors: 'G. Benettin, L. Galgani, A. Giorgilli, J.-M. Strelcyn', year: 1980, title: 'Lyapunov characteristic exponents for smooth dynamical systems and for Hamiltonian systems', journal: 'Meccanica 15:9-20' },
      ],
    },
    notePlaceholder: 'What happens to lambda near the accumulation point r_inf ~ 3.5699?',
  };

  build() {
    this.model = new LyapunovModel({ r: 3.5, x0: 0.3, nSteps: 5000 });
    this.lyapView = new LyapunovView(this.view);

    this.layout.setStageNote(
      'Lyapunov exponent via Benettin two-orbit method. ' +
      'lambda > 0: chaos. lambda < 0: stable orbit. ' +
      'r=4: lambda = ln(2) exactly.',
    );

    this.layout.addControl(new Slider({
      id: this.controlId('r'),
      label: 'r',
      min: 2.5, max: 4, step: 0.001,
      value: 3.5,
      format: v => v.toFixed(3),
      onInput: (v) => { this.model.r = v; this.lyapView._sweepCache = null; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('x0'),
      label: 'x_0',
      min: 0.01, max: 0.99, step: 0.01,
      value: 0.3,
      format: v => v.toFixed(2),
      onInput: (v) => { this.model.x0 = v; this._update(); },
    }));

    this._readout = new ReadoutPanel([
      { id: 'lambda', label: '\u03BB (Lyapunov)', sym: true },
      { id: 'orbitType', label: 'Orbit type' },
    ]);
    this.layout.addReadout(this._readout);
    this._update();
  }

  _update() {
    const m = this.model;
    const { lambda, superstable } = m.benettin(m.r, m.x0, 5000, 500);
    if (superstable) {
      this._readout.set('lambda', '-\u221E (superstable)');
      this._readout.set('orbitType', 'superstable');
    } else {
      this._readout.set('lambda', lambda.toFixed(4));
      this._readout.set('orbitType', lambda > 0.01 ? 'chaotic' : lambda < -0.01 ? 'stable' : 'marginal');
    }
    this.lyapView.draw(m);
  }

  draw() { this._update(); }
}
