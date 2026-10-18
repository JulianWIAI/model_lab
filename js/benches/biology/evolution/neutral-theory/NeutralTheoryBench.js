/**
 * NeutralTheoryBench — Wright-Fisher neutral evolution explorer.
 */
import { Bench } from '../../../../core/Bench.js';
import { NeutralTheoryModel } from './NeutralTheoryModel.js';
import { NeutralTheoryView } from './NeutralTheoryView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class NeutralTheoryBench extends Bench {
  static meta = {
    id: 'neutral-theory',
    title: 'Neutral theory',
    navLabel: 'Neutral theory',
    canvasLabel: 'Conditional fixation/loss times vs p₀',
    level: 'graduate',
    keywords: [
      'neutral theory', 'Wright-Fisher', 'genetic drift', 'fixation', 'loss',
      'Kimura', 'diffusion approximation', 'Markov chain', 'allele frequency',
    ],
    related: ['biology/drift', 'biology/coalescence'],
  };

  build() {
    this.model = new NeutralTheoryModel({ N: 25, p0: 0.1 });
    this.ntView = new NeutralTheoryView(this.view);

    this.layout.addControl(new Slider({
      id: this.controlId('N'),
      label: 'population N',
      min: 5, max: 100, step: 5,
      value: this.model.N,
      format: v => v.toFixed(0),
      onInput: v => { this.model = new NeutralTheoryModel({ N: v, p0: this.model.p0 }); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('p0'),
      label: 'initial frequency p₀',
      min: 0.01, max: 0.99, step: 0.01,
      value: this.model.p0,
      format: v => v.toFixed(2),
      onInput: v => { this.model = new NeutralTheoryModel({ N: this.model.N, p0: v }); },
    }));

    this.readouts = new ReadoutPanel([
      { key: 'u',      label: 'fixation prob u(p₀)' },
      { key: 'tFix',   label: 't_fix (diffusion)' },
      { key: 'tLoss',  label: 't_loss (diffusion)' },
    ]);
    this.layout.setReadouts(this.readouts);
  }

  update(_dt) {}

  draw() {
    this.ntView.draw(this.model);
    this.readouts.set('u',     this.model.fixationProbability().toFixed(4));
    this.readouts.set('tFix',  this.model.tFix().toFixed(2));
    this.readouts.set('tLoss', this.model.tLoss().toFixed(2));
  }
}
