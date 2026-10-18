/**
 * ClausiusClapeyronBench -- vapour pressure and boiling point.
 * Controls: DH slider, T slider. Readouts: P, dP/dT, T_b.
 */
import { Bench } from '../../../../core/Bench.js';
import { ClausiusClapeyronModel } from './ClausiusClapeyronModel.js';
import { ClausiusClapeyronView } from './ClausiusClapeyronView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class ClausiusClapeyronBench extends Bench {
  static meta = {
    id: 'clausius-clapeyron',
    title: 'Clausius-Clapeyron',
    navLabel: 'Clausius-Clapeyron',
    canvasLabel: 'Clausius-Clapeyron equation: vapour pressure vs temperature',
    level: 'university',
    keywords: [
      'Clausius-Clapeyron', 'vapour pressure', 'boiling point', 'enthalpy',
      'vaporisation', 'phase transition', 'thermodynamics', 'RK4',
    ],
    related: ['physics/thermodynamics/carnot', 'chemistry/thermodynamics/gibbs'],
  };

  static info = {
    formula:
      'dP/dT = DH_vap * P / (R * T^2)\n' +
      'ln(P2/P1) = -DH/R * (1/T2 - 1/T1)\n' +
      'R = N_A * k_B = 8.31446261815324 J/(mol*K)\n' +
      'DH_vap(water) = 40660 J/mol (UNVERIFIED)',
    predict: [
      'At what temperature does water boil at 50000 Pa (about half atmospheric)?',
      'How does dP/dT change with temperature along the vapour pressure curve?',
      'If DH_vap were doubled, how would the boiling point at 1 atm change?',
    ],
    breaks: [
      'Assumes constant DH_vap (temperature-independent); real DH varies with T.',
      'Ideal gas approximation for vapour (DV ~ RT/P); fails near critical point.',
      'CC equation can give P<0 for very low T as a mathematical artefact; the model does not claim sub-triple-point validity.',
    ],
    derive: [
      { text: 'Clausius-Clapeyron: dP/dT = DH/(T*DV). With DV ~ V_gas = RT/P: dP/dT = DH*P/(RT^2).' },
      { text: 'Integrate: d(lnP)/dT = DH/(RT^2); ln(P2/P1) = -DH/R*(1/T2-1/T1).' },
      { text: 'R = N_A*k_B = 6.02214076e23 * 1.380649e-23 = 8.31446261815324 J/(mol*K). Exact by 2019 SI.' },
    ],
    research: {
      questions: [
        'How accurate is the constant-DH approximation over a 50 K range?',
        'What happens to the CC equation near the critical point?',
      ],
      challenge: 'Derive the Antoine equation as a refinement of the integrated CC equation with temperature-dependent DH.',
      papers: [
        { authors: 'R. Clausius', year: 1850, title: 'Ueber die bewegende Kraft der Warme', journal: 'Ann Phys 155:500' },
      ],
    },
    notePlaceholder: 'Compare RK4-integrated P(T) with the closed-form CC equation.',
  };

  build() {
    this.model = new ClausiusClapeyronModel();
    this.ccView = new ClausiusClapeyronView(this.view);

    this.layout.setStageNote(
      'Clausius-Clapeyron: dP/dT = DH*P/(RT^2). ' +
      'DH_vap(water) = 40660 J/mol (UNVERIFIED).',
    );

    this.layout.addControl(new Slider({
      id: this.controlId('DH'),
      label: 'DH (J/mol)',
      min: 20000, max: 60000, step: 100,
      value: 40660,
      format: v => v.toFixed(0),
      onInput: (v) => { this.model.DH = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('T'),
      label: 'T (K)',
      min: 300, max: 400, step: 0.1,
      value: 373.15,
      format: v => v.toFixed(1),
      onInput: (v) => { this.model.T_b = v; this._update(); },
    }));

    this._readout = new ReadoutPanel([
      { id: 'P', label: 'P (Pa)' },
      { id: 'dPdT', label: 'dP/dT (Pa/K)' },
      { id: 'DH', label: 'DH (J/mol)' },
    ]);
    this.layout.addReadout(this._readout);
    this._update();
  }

  _update() {
    const m = this.model;
    const P = m.pressure(m.T_b);
    const slope = m.dPdT(m.T_b, P);
    this._readout.set('P', P.toFixed(1));
    this._readout.set('dPdT', slope.toFixed(2));
    this._readout.set('DH', String(m.DH));
    this.ccView.draw(m);
  }

  draw() { this._update(); }
}
