/**
 * PerceptronBench — interactive perceptron on configurable gate datasets.
 */
import { Bench } from '../../../../core/Bench.js';
import { PerceptronModel } from './PerceptronModel.js';
import { PerceptronView } from './PerceptronView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

// Standard 2-input gate datasets (augmented: x̃ = [x1, x2, 1])
const DATASETS = {
  or:  { data: [[-1,-1],[-1,1],[1,-1],[1,1]], labels: [-1,1,1,1] },
  and: { data: [[-1,-1],[-1,1],[1,-1],[1,1]], labels: [-1,-1,-1,1] },
  xor: { data: [[-1,-1],[-1,1],[1,-1],[1,1]], labels: [-1,1,1,-1] },
};

export class PerceptronBench extends Bench {
  static meta = {
    id: 'perceptron',
    title: 'Perceptron',
    navLabel: 'Perceptron',
    canvasLabel: 'Decision boundary (2D)',
    level: 'university',
    keywords: [
      'perceptron', 'Rosenblatt', 'linear classifier', 'weight update', 'convergence',
      'Novikoff bound', 'bias', 'augmented input', 'linear separability', 'XOR',
    ],
    related: ['neuroscience/hopfield'],
  };

  build() {
    this._datasetKey = 'or';
    this.model = new PerceptronModel({ eta: 1.0, maxEpochs: 1000 });
    this._retrain();

    this.pView = new PerceptronView(this.view);

    this.layout.addControl(new Slider({
      id: this.controlId('eta'),
      label: 'learning rate η',
      min: 0.1, max: 5, step: 0.1,
      value: 1.0,
      format: v => v.toFixed(1),
      onInput: v => { this.model = new PerceptronModel({ eta: v }); this._retrain(); },
    }));

    this.readouts = new ReadoutPanel([
      { key: 'dataset',    label: 'dataset' },
      { key: 'eta',        label: 'η' },
      { key: 'converged',  label: 'converged' },
      { key: 'epochs',     label: 'epochs' },
      { key: 'mistakes',   label: 'mistakes' },
      { key: 'novikoff',   label: '(R/γ)² bound' },
    ]);
    this.layout.setReadouts(this.readouts);
  }

  _retrain() {
    const ds = DATASETS[this._datasetKey];
    this.model.train(ds.data, ds.labels);
    this._data   = ds.data;
    this._labels = ds.labels;

    if (this._datasetKey !== 'xor') {
      // OR gate w* = (1,1,1); AND gate w* = (1,1,-1)
      const wStar = this._datasetKey === 'or' ? [1, 1, 1] : [1, 1, -1];
      this._novikoff = PerceptronModel.novikoffBound(ds.data, ds.labels, wStar);
    } else {
      this._novikoff = Infinity;
    }
  }

  update(_dt) {}

  draw() {
    this.pView.draw(this.model, this._data, this._labels);
    this.readouts.set('dataset',   this._datasetKey);
    this.readouts.set('eta',       this.model.eta.toFixed(1));
    this.readouts.set('converged', String(this.model.converged));
    this.readouts.set('epochs',    String(this.model.epochs));
    this.readouts.set('mistakes',  String(this.model.totalMistakes));
    this.readouts.set('novikoff',
      isFinite(this._novikoff) ? this._novikoff.toFixed(2) : '∞ (not separable)');
  }
}
