/**
 * IsingScalingBench -- Ising model finite-size scaling and Wolff cluster algorithm.
 * Controls: T slider, L selector. Readouts: <|m|>, T/T_c, Binder U.
 */
import { Bench } from '../../../../core/Bench.js';
import { IsingScalingModel } from './IsingScalingModel.js';
import { IsingScalingView } from './IsingScalingView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class IsingScalingBench extends Bench {
  static meta = {
    id: 'ising-scaling',
    title: 'Ising finite-size scaling',
    navLabel: 'Ising scaling',
    canvasLabel: 'Ising model: Yang magnetisation and finite-size scaling',
    level: 'graduate',
    keywords: [
      'Ising model', 'finite-size scaling', 'Wolff cluster', 'Binder cumulant',
      'Yang magnetisation', 'critical exponent', 'Onsager', 'phase transition',
    ],
    related: ['physics/statistical-mechanics/ising'],
  };

  static info = {
    formula:
      'T_c = 2/ln(1+sqrt(2))\n' +
      'M(T) = (1 - sinh(2/T)^(-4))^(1/8)  (Yang, L=inf)\n' +
      'U = 1 - <m^4>/(3<m^2>^2)  (Binder cumulant)\n' +
      '<|m|> * L^(1/8) ~ const at T_c  (finite-size scaling)',
    predict: [
      'What is the Binder cumulant U at T_c for large L?',
      'How does <|m|> scale with L at T_c?',
      'Why does <m>=0 by symmetry, even below T_c?',
    ],
    breaks: [
      'Exact enumeration only feasible for small L (L=4: 2^16 states).',
      'Yang formula is for infinite L; finite L gives larger apparent M near T_c.',
      'U* ~ 0.61 at T_c (Kamieniarz-Blote 1993, cited not fetched, UNVERIFIED).',
      'beta=1/8 is exact 2D Ising exponent (Onsager/Yang); no mean-field or finite-size beta claim.',
    ],
    derive: [
      { text: 'T_c: sinh(2K_c)=1, K_c=J/kT_c, so T_c=2J/(k*ln(1+sqrt(2))).' },
      { text: 'Yang: M=(<sigma>)=(1-sinh^{-4}(2K))^{1/8} for T<T_c, M=0 for T>T_c.' },
      { text: 'Binder: U=1-<m^4>/(3<m^2>^2); universal at T_c, U*~0.61.' },
      { text: 'FSS: <|m|>~L^{-beta/nu} f((T-T_c)*L^{1/nu}); at T_c, <|m|>~L^{-1/8}.' },
    ],
    research: {
      questions: [
        'Why is the 2D Ising model exactly solvable but the 3D version is not?',
        'What is the Wolff algorithm advantage over Metropolis near T_c?',
      ],
      challenge: 'Derive T_c from the self-duality of the 2D Ising model on a square lattice.',
      papers: [
        { authors: 'L. Onsager', year: 1944, title: 'Crystal statistics I', journal: 'Phys Rev 65:117' },
        { authors: 'C.N. Yang', year: 1952, title: 'The spontaneous magnetization of a two-dimensional Ising model', journal: 'Phys Rev 85:808' },
        { authors: 'G. Kamieniarz, H.W.J. Blote', year: 1993, title: 'Universal ratio of magnetization moments in two-dimensional Ising models', journal: 'J Phys A 26:201', note: 'cited not fetched, UNVERIFIED' },
      ],
    },
    notePlaceholder: 'Compare <|m|>*L^(1/8) for L=4 and L=8 at T_c. Are they similar?',
  };

  build() {
    this.model = new IsingScalingModel({ L: 8, T: 2.27 });
    this.scalingView = new IsingScalingView(this.view);

    this.layout.setStageNote(
      'Yang curve (L=inf) + Wolff MC (finite L). ' +
      '<m>=0 by symmetry; <|m|>>0 is the order parameter.',
    );

    this.layout.addControl(new Slider({
      id: this.controlId('T'),
      label: 'T',
      min: 0.5, max: 4, step: 0.01,
      value: 2.27,
      format: v => v.toFixed(2),
      onInput: (v) => { this.model.T = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('L'),
      label: 'L',
      min: 4, max: 16, step: 4,
      value: 8,
      format: v => String(v),
      onInput: (v) => { this.model.L = v; this._update(); },
    }));

    this._readout = new ReadoutPanel([
      { id: 'mAvg', label: '<|m|>' },
      { id: 'tRatio', label: 'T/T_c' },
      { id: 'binder', label: 'U (Binder)' },
    ]);
    this.layout.addReadout(this._readout);
    this._update();
  }

  _update() {
    const m = this.model;
    // Yang curve
    const yangPts = [];
    for (let T = 0.1; T < m.Tc; T += 0.05) {
      yangPts.push([T, IsingScalingModel.yangMagnetisation(T)]);
    }
    yangPts.push([m.Tc, 0]);
    for (let T = m.Tc; T <= 4; T += 0.05) yangPts.push([T, 0]);

    // Quick Wolff run
    const { mAvg, se, U } = IsingScalingModel.wolff(m.L, m.T, m.J, 500, 2000, 50, 42);
    this._readout.set('mAvg', mAvg.toFixed(4));
    this._readout.set('tRatio', (m.T / m.Tc).toFixed(4));
    this._readout.set('binder', U.toFixed(4));
    this.scalingView.draw(m, { yangPts, wolffM: mAvg, wolffSE: se });
  }

  draw() { this._update(); }
}
