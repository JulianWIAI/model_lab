/**
 * BayesCognitiveBench -- Bayesian causal inference in multisensory perception.
 */
import { Bench } from '../../../../core/Bench.js';
import { BayesCognitiveModel } from './BayesCognitiveModel.js';
import { BayesCognitiveView } from './BayesCognitiveView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class BayesCognitiveBench extends Bench {
  static meta = {
    id: 'bayesian-cognitive',
    title: 'Bayesian causal inference',
    navLabel: 'Bayesian causal inference',
    canvasLabel: 'Bayesian causal inference: P(common cause) vs cue separation',
    level: 'graduate',
    keywords: [
      'Bayesian', 'causal inference', 'multisensory', 'cue integration',
      'precision weighting', 'common cause', 'model averaging',
    ],
    related: ['psychology/psychophysics/signal-detection'],
  };

  static info = {
    formula:
      'P(C=1|x₁,x₂) = p·L₁ / (p·L₁ + (1-p)·L₀)\n' +
      'ŝ(C=1) = Σ(xᵢ/σᵢ²) / Σ(1/σᵢ² + 1/σs²)\n' +
      'ŝᵢ(C=0) = xᵢ·σs²/(σᵢ²+σs²)',
    predict: [
      'With equal σ and x1=x2=0, is P(C=1) > 0.5 or < 0.5?',
      'As σs increases, what happens to P(C=1)?',
      'When σ1 << σ2, which cue dominates the fused estimate?',
    ],
    breaks: [
      'Assumes Gaussian cue likelihoods — real neurons may not be Gaussian.',
      'Flat world: no spatial structure, no timing of multisensory inputs.',
      'Prior on source N(0,σs²) is arbitrary; real priors are learned.',
    ],
    derive: [
      { text: 'L(C=1) = ∫ N(x1;s,σ1²)N(x2;s,σ2²)N(s;0,σs²) ds (marginal under common cause).' },
      { text: 'L(C=0) = N(x1;0,σ1²+σs²)·N(x2;0,σ2²+σs²) (independent causes, each marginalised).' },
      { text: 'Fused estimate: posterior mean under C=1, precision-weighted including prior.' },
      { text: 'Model averaging: E[s] = P(C=1)·ŝ(C=1) + P(C=0)·ŝ(C=0).' },
    ],
    research: {
      questions: [
        'How does the brain implement Bayesian model averaging?',
        'What neural mechanism detects common vs separate causes?',
      ],
      challenge: 'Derive the reviewer formula P = r/(1+r) for equal σ, x1=x2=0.',
      papers: [
        { authors: 'K.P. Körding, U. Beierholm, W.J. Ma, S. Quartz, J.B. Tenenbaum, L. Shams', year: 2007, title: 'Causal inference in multisensory perception', journal: 'PLOS ONE 2(9):e943' },
      ],
    },
    notePlaceholder: 'What is P(C=1) when x1=0, x2=5 with σ=1?',
  };

  build() {
    this.model = new BayesCognitiveModel();
    this.bcView = new BayesCognitiveView(this.view);

    this.layout.setStageNote(
      'Bayesian causal inference: P(common cause) drops with cue separation. ' +
      'Precision-weighted fusion when P(C=1) is high.',
    );

    this.layout.addControl(new Slider({
      id: this.controlId('x1'),
      label: 'x₁',
      min: -5, max: 5, step: 0.1,
      value: 0,
      format: v => v.toFixed(1),
      onInput: (v) => { this.model.x1 = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('x2'),
      label: 'x₂',
      min: -5, max: 10, step: 0.1,
      value: 0,
      format: v => v.toFixed(1),
      onInput: (v) => { this.model.x2 = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('sigma'),
      label: 'σ (cue noise)',
      min: 0.1, max: 5, step: 0.1,
      value: 1,
      format: v => v.toFixed(1),
      onInput: (v) => { this.model.sigma1 = v; this.model.sigma2 = v; this._update(); },
    }));

    this._readout = new ReadoutPanel([
      { id: 'pCommon', label: 'P(C=1)' },
      { id: 'sFused', label: 'ŝ fused' },
      { id: 'sAvg', label: 'ŝ model-avg' },
    ]);
    this.layout.addReadout(this._readout);
    this._update();
  }

  _update() {
    const state = this.model.compute();
    this._readout.set('pCommon', state.P.toFixed(6));
    this._readout.set('sFused', state.sFused.toFixed(6));
    this._readout.set('sAvg', state.sAvg.toFixed(6));
    this.bcView.draw(this.model);
  }

  draw() { this._update(); }
}
