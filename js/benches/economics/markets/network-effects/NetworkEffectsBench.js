/**
 * NetworkEffectsBench — network adoption tipping-point explorer.
 */
import { Bench } from '../../../../core/Bench.js';
import { NetworkEffectsModel } from './NetworkEffectsModel.js';
import { NetworkEffectsView } from './NetworkEffectsView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class NetworkEffectsBench extends Bench {
  static meta = {
    id: 'network-effects',
    title: 'Network effects',
    navLabel: 'Network effects',
    canvasLabel: 'Adoption fraction x(t) and phase portrait',
    level: 'intro',
    keywords: [
      'network effects', 'tipping point', 'adoption', 'Metcalfe', 'Reed', 'ODE',
      'RK4', 'bifurcation', 'S-curve', 'marginal value', 'critical mass',
    ],
    related: ['economics/supply-demand', 'biology/logistic'],
  };

  build() {
    this.model = new NetworkEffectsModel({ N: 100, v1: 0.05, c: 2, x0: 0.42 });
    this.neView = new NetworkEffectsView(this.view);
    this._traj  = [{ t: 0, x: this.model.x }];
    this._nSteps = 1000;  // T = 10

    this.layout.addControl(new Slider({
      id: this.controlId('x0'),
      label: 'initial adoption x₀',
      min: 0.01, max: 0.99, step: 0.01,
      value: 0.42,
      format: v => v.toFixed(2),
      onInput: v => { this.model.reset(v); this._simulate(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('v1'),
      label: 'link value v₁',
      min: 0.01, max: 0.2, step: 0.005,
      value: this.model.v1,
      format: v => v.toFixed(3),
      onInput: v => { this.model.v1 = v; this.model.reset(this.model.x); this._simulate(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('c'),
      label: 'joining cost c',
      min: 0.1, max: 10, step: 0.1,
      value: this.model.c,
      format: v => v.toFixed(1),
      onInput: v => { this.model.c = v; this.model.reset(this.model.x); this._simulate(); },
    }));

    this.readouts = new ReadoutPanel([
      { key: 'xStar',   label: 'tipping x*' },
      { key: 'fPrime',  label: 'f\'(x*) [unstable if >0]' },
      { key: 'xFinal',  label: 'x after T=10' },
      { key: 'metcalfe', label: 'Metcalfe marginal(n=10)' },
    ]);
    this.layout.setReadouts(this.readouts);
    this._simulate();
  }

  _simulate() {
    const x0 = this.model.x;
    this.model.reset(x0);
    this._traj = this.model.run(this._nSteps);
  }

  update(_dt) {}

  draw() {
    this.neView.draw(this.model, this._traj);
    this.readouts.set('xStar',   this.model.tippingPoint().toFixed(4));
    this.readouts.set('fPrime',  this.model.fPrimeAtStar().toFixed(4));
    this.readouts.set('xFinal',  this._traj[this._traj.length - 1].x.toFixed(6));
    this.readouts.set('metcalfe',
      NetworkEffectsModel.metcalfeMarginal(this.model.v1, 10).toFixed(4));
  }
}
