/**
 * MatchingLawBench -- Herrnstein's matching law and melioration.
 */
import { Bench } from '../../../../core/Bench.js';
import { MatchingLawModel } from './MatchingLawModel.js';
import { MatchingLawView } from './MatchingLawView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class MatchingLawBench extends Bench {
  static meta = {
    id: 'matching-law',
    title: 'Matching law',
    navLabel: 'Matching law',
    canvasLabel: 'Matching law: generalised matching and Herrnstein hyperbola',
    level: 'university',
    keywords: [
      'matching law', 'Herrnstein', 'melioration', 'concurrent schedules',
      'reinforcement', 'VI schedule', 'under-matching', 'bias',
    ],
    related: ['psychology/learning/rescorla-wagner', 'psychology/learning/reinforcement-learning'],
  };

  static info = {
    formula:
      'Strict: B₁/B₂ = R₁/R₂\n' +
      'Generalised: B₁/B₂ = b·(R₁/R₂)^a\n' +
      'VI feedback: r = λB/(λ+B)\n' +
      'Hyperbola: B = kR/(R+Re)',
    predict: [
      'With λ1=2, λ2=1 on concurrent VI, what is the equilibrium B1/B2?',
      'What happens to B1/B2 when a < 1 (under-matching)?',
      'At what R does B reach half its maximum on the Herrnstein hyperbola?',
    ],
    breaks: [
      'VR schedules produce exclusive preference, not matching.',
      'Changeover delay (COD) is needed for matching in real experiments.',
      'Matching law is descriptive, not a universal optimality principle.',
      'Hyperbola has no inflection point (monotonically increasing, concave).',
    ],
    derive: [
      { text: 'VI feedback: r = λB/(λ+B). Local rate: r/B = λ/(λ+B).' },
      { text: 'Melioration: shift to higher local rate. Equilibrium: λ₁/(λ₁+B₁) = λ₂/(λ₂+B₂).' },
      { text: 'Algebra: λ₁B₂ = λ₂B₁ → B₁/B₂ = λ₁/λ₂ = r₁/r₂ (strict matching).' },
      { text: 'Generalised: log(B₁/B₂) = a·log(R₁/R₂) + log(b). Under-matching: a < 1.' },
    ],
    research: {
      questions: [
        'Is matching a fundamental law or an artifact of VI schedule properties?',
        'Why do VR schedules produce exclusive preference instead of matching?',
      ],
      challenge: 'Prove algebraically that melioration on concurrent VI yields strict matching.',
      papers: [
        { authors: 'P.A. de Villiers, R.J. Herrnstein', year: 1976, title: 'Toward a law of response strength', journal: 'Psychol Bull 83(6):1131-1153' },
        { authors: 'R.J. Herrnstein, D.H. Vaughan Jr.', year: 1980, title: 'Melioration and behavioral allocation', journal: 'In J.E.R. Staddon (Ed.), Limits to Action' },
      ],
    },
    notePlaceholder: 'If a = 0.8 and R1/R2 = 4, what is B1/B2?',
  };

  build() {
    this.model = new MatchingLawModel();
    this.mlView = new MatchingLawView(this.view);

    this.layout.setStageNote(
      'Matching law: generalised matching B₁/B₂ = b·(R₁/R₂)^a. ' +
      'Herrnstein hyperbola B = kR/(R+Re). Melioration → strict matching on VI.',
    );

    this.layout.addControl(new Slider({
      id: this.controlId('a'),
      label: 'a (sensitivity)',
      min: 0.1, max: 2, step: 0.05,
      value: 1,
      format: v => v.toFixed(2),
      onInput: (v) => { this.model.a = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('b'),
      label: 'b (bias)',
      min: 0.1, max: 3, step: 0.05,
      value: 1,
      format: v => v.toFixed(2),
      onInput: (v) => { this.model.b = v; this._update(); },
    }));

    this._readout = new ReadoutPanel([
      { id: 'bratio', label: 'B₁/B₂ at R=2:1' },
      { id: 'halfmax', label: 'B at R=Re (half-max)' },
      { id: 'matching', label: 'Matching type' },
    ]);
    this.layout.addReadout(this._readout);
    this._update();
  }

  _update() {
    const m = this.model;
    const bratio = MatchingLawModel.generalisedMatching(2, 1, m.a, m.b);
    const halfmax = MatchingLawModel.herrnsteinHyperbola(m.Re, m.k, m.Re);
    let mtype = 'strict';
    if (m.a < 0.95) mtype = 'under';
    else if (m.a > 1.05) mtype = 'over';
    this._readout.set('bratio', bratio.toFixed(4));
    this._readout.set('halfmax', halfmax.toFixed(1));
    this._readout.set('matching', mtype);
    this.mlView.draw(m);
  }

  draw() { this._update(); }
}
