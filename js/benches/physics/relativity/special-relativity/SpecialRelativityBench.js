/**
 * SpecialRelativityBench — interactive special relativity explorer.
 */
import { Bench } from '../../../../core/Bench.js';
import { SpecialRelativityModel } from './SpecialRelativityModel.js';
import { SpecialRelativityView } from './SpecialRelativityView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class SpecialRelativityBench extends Bench {
  static meta = {
    id: 'special-relativity',
    title: 'Special relativity',
    navLabel: 'Special relativity',
    canvasLabel: 'Lorentz factor γ vs velocity β',
    level: 'university',
    keywords: [
      'special relativity', 'Lorentz factor', 'time dilation', 'length contraction',
      'relativistic momentum', 'kinetic energy', 'velocity addition', 'rapidity',
      'muon', 'Einstein', 'beta', 'gamma',
    ],
    related: ['physics/particle-in-box'],
  };

  build() {
    this.model = new SpecialRelativityModel({ beta: 0.6, beta_u: 0.9, beta_v: 0.5 });
    this.srView = new SpecialRelativityView(this.view);

    this.layout.addControl(new Slider({
      id: this.controlId('beta'),
      label: 'velocity β = v/c',
      min: 0, max: 0.9999, step: 0.0001,
      value: this.model.beta,
      format: v => v.toFixed(4),
      onInput: v => { this.model.beta = v; },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('beta_u'),
      label: 'object β_u (addition)',
      min: 0, max: 0.9999, step: 0.0001,
      value: this.model.beta_u,
      format: v => v.toFixed(4),
      onInput: v => { this.model.beta_u = v; },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('beta_v'),
      label: 'frame β_v (addition)',
      min: 0, max: 0.9999, step: 0.0001,
      value: this.model.beta_v,
      format: v => v.toFixed(4),
      onInput: v => { this.model.beta_v = v; },
    }));

    this.readouts = new ReadoutPanel([
      { key: 'gamma',    label: 'γ (Lorentz factor)' },
      { key: 'timeDil',  label: 'Δt_dilated / Δt_proper' },
      { key: 'lenCon',   label: 'L / L₀ (contraction)' },
      { key: 'KE',       label: 'KE (J)' },
      { key: 'u_prime',  label: 'u′/c (vel. add.)' },
    ]);
    this.layout.setReadouts(this.readouts);
  }

  update(_dt) {}

  draw() {
    this.srView.draw(this.model);
    const g = this.model.gamma();
    this.readouts.set('gamma',   g.toFixed(6));
    this.readouts.set('timeDil', g.toFixed(6));
    this.readouts.set('lenCon',  (1 / g).toFixed(6));
    this.readouts.set('KE',      this.model.kineticEnergy().toExponential(4));
    this.readouts.set('u_prime', this.model.velocityAdditionBeta().toFixed(6));
  }
}
