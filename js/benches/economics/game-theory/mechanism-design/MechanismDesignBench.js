/**
 * MechanismDesignBench -- optimal auction design (Myerson).
 */
import { Bench } from '../../../../core/Bench.js';
import { MechanismDesignModel } from './MechanismDesignModel.js';
import { MechanismDesignView } from './MechanismDesignView.js';
import { Slider } from '../../../../ui/Slider.js';
import { ReadoutPanel } from '../../../../ui/ReadoutPanel.js';

export class MechanismDesignBench extends Bench {
  static meta = {
    id: 'mechanism-design',
    title: 'Mechanism design',
    navLabel: 'Mechanism design',
    canvasLabel: 'Myerson optimal auction: revenue vs reserve price',
    level: 'graduate',
    keywords: [
      'mechanism design', 'Myerson', 'optimal auction', 'virtual value',
      'reserve price', 'Bulow-Klemperer', 'revenue equivalence', 'IPV',
    ],
    related: ['economics/game-theory/auctions', 'economics/game-theory/nash-equilibria'],
  };

  static info = {
    formula:
      'psi(v) = 2v - 1  (virtual value, U[0,1])\n' +
      'R_n(p) = n*[2(1-p^{n+1})/(n+1) - (1-p^n)/n]\n' +
      'p* = 1/2  (optimal reserve)\n' +
      'Bulow-Klemperer: R_n(0) > R_{n-1}(p*)',
    predict: [
      'With n=2 bidders and no reserve, what is the expected revenue?',
      'Why is the optimal reserve p*=1/2 independent of n?',
      'Does adding one bidder always beat setting the optimal reserve?',
    ],
    breaks: [
      'Assumes symmetric IPV (independent private values) from U[0,1].',
      'Does not apply to correlated values, asymmetric bidders, or risk-averse agents.',
      'Revenue equivalence holds only for IPV symmetric settings.',
    ],
    derive: [
      { text: 'Virtual value psi(v) = v - (1-F(v))/f(v) = v - (1-v)/1 = 2v-1 for U[0,1].' },
      { text: 'Optimal reserve p*: psi(p*)=0 -> 2p*-1=0 -> p*=1/2.' },
      { text: 'R_n(p) = n*integral_p^1 (2v-1)*v^{n-1} dv (density of highest order stat).' },
      { text: 'Bulow-Klemperer: adding a bidder with no reserve yields more revenue than optimal reserve with n-1 bidders.' },
    ],
    research: {
      questions: [
        'Why does Myerson use virtual values instead of actual values?',
        'How does the optimal mechanism change with correlated values?',
      ],
      challenge: 'Prove that R_n(0) = (n-1)/(n+1) for U[0,1] (expected second-highest order statistic).',
      papers: [
        { authors: 'R.B. Myerson', year: 1981, title: 'Optimal auction design', journal: 'Math OR 6:58-73' },
        { authors: 'J. Bulow, P. Klemperer', year: 1996, title: 'Auctions versus negotiations', journal: 'Am Econ Rev 86:180-194' },
      ],
    },
    notePlaceholder: 'Compare R_3(0) with R_2(0.5). Which is larger?',
  };

  build() {
    this.model = new MechanismDesignModel({ n: 2, reserve: 0 });
    this.mdView = new MechanismDesignView(this.view);

    this.layout.setStageNote(
      'Myerson optimal auction: revenue curves R_n(p) for n=1..5 bidders. ' +
      'Optimal reserve p*=1/2 for U[0,1].',
    );

    this.layout.addControl(new Slider({
      id: this.controlId('n'),
      label: 'n (bidders)',
      min: 1, max: 5, step: 1,
      value: 2,
      format: v => String(v),
      onInput: (v) => { this.model.n = v; this._update(); },
    }));

    this.layout.addControl(new Slider({
      id: this.controlId('reserve'),
      label: 'Reserve p',
      min: 0, max: 1, step: 0.01,
      value: 0,
      format: v => v.toFixed(2),
      onInput: (v) => { this.model.reserve = v; this._update(); },
    }));

    this._readout = new ReadoutPanel([
      { id: 'revenue', label: 'Revenue R(p,n)' },
      { id: 'optimal', label: 'R(p*=0.5,n)' },
      { id: 'noReserve', label: 'R(0,n)' },
    ]);
    this.layout.addReadout(this._readout);
    this._update();
  }

  _update() {
    const m = this.model;
    const R = MechanismDesignModel.revenue(m.reserve, m.n);
    const Ropt = MechanismDesignModel.revenue(0.5, m.n);
    const R0 = MechanismDesignModel.revenue(0, m.n);
    this._readout.set('revenue', R.toFixed(6));
    this._readout.set('optimal', Ropt.toFixed(6));
    this._readout.set('noReserve', R0.toFixed(6));
    this.mdView.draw(m);
  }

  draw() { this._update(); }
}
