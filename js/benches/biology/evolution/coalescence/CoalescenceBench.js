/**
 * CoalescenceBench — Kingman's coalescent explorer.
 */
import { Bench } from '../../../../core/Bench.js';
import { CoalescenceModel } from './CoalescenceModel.js';
import { CoalescenceView } from './CoalescenceView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class CoalescenceBench extends Bench {
  static meta = {
    id: 'coalescence',
    title: 'Kingman\'s coalescent',
    navLabel: 'Coalescence',
    canvasLabel: 'E[T_MRCA] and SD(T_MRCA) vs sample size n',
    level: 'graduate',
    keywords: [
      'coalescence', 'Kingman', 'MRCA', 'genealogy', 'effective population size',
      'Watterson estimator', 'Tajima D', 'segregating sites', 'pairwise diversity',
      'population genetics', 'neutral theory',
    ],
    related: ['biology/neutral-theory', 'biology/drift'],
  };

  build() {
    this.model = new CoalescenceModel({ n: 10, Ne: 1000, mu: 1e-5 });
    this.coalView = new CoalescenceView(this.view);

    this.layout.addControl(new Slider({
      id: this.controlId('n'),
      label: 'sample size n',
      min: 2, max: 50, step: 1,
      value: this.model.n,
      format: v => v.toFixed(0),
      onInput: v => {
        this.model = new CoalescenceModel({ n: v, Ne: this.model.Ne, mu: this.model.mu });
      },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('Ne'),
      label: 'effective pop. size Ne',
      min: 100, max: 10000, step: 100,
      value: this.model.Ne,
      format: v => v.toFixed(0),
      onInput: v => {
        this.model = new CoalescenceModel({ n: this.model.n, Ne: v, mu: this.model.mu });
      },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('mu'),
      label: 'mutation rate μ (×10⁻⁵)',
      min: 0.1, max: 10, step: 0.1,
      value: this.model.mu * 1e5,
      format: v => v.toFixed(1),
      onInput: v => {
        this.model = new CoalescenceModel({ n: this.model.n, Ne: this.model.Ne, mu: v * 1e-5 });
      },
    }));

    this.readouts = new ReadoutPanel([
      { key: 'theta',   label: 'θ = 4·Ne·μ' },
      { key: 'eTMRCA',  label: 'E[T_MRCA] (gen)' },
      { key: 'sdTMRCA', label: 'SD(T_MRCA) (gen)' },
      { key: 'eS',      label: 'E[S] (seg. sites)' },
      { key: 'ePi',     label: 'E[π] (pairwise π)' },
    ]);
    this.layout.setReadouts(this.readouts);
  }

  update(_dt) {}

  draw() {
    this.coalView.draw(this.model);
    const m = this.model;
    this.readouts.set('theta',   m.theta.toFixed(6));
    this.readouts.set('eTMRCA',  m.expectedTMRCA().toFixed(1));
    this.readouts.set('sdTMRCA', m.sdTMRCA().toFixed(1));
    this.readouts.set('eS',      m.expectedS().toFixed(4));
    this.readouts.set('ePi',     m.expectedPi().toFixed(6));
  }
}
