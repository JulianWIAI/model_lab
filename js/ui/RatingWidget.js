import { el } from './el.js';
import { storage } from '../core/Storage.js';

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

/**
 * Five-star rating widget.
 *
 * Stores the user's rating in localStorage. The aggregate (average + count)
 * comes from a backend that is stubbed out — see #loadAggregate and
 * #submitRating below. When the backend is wired up those two methods are
 * the only things that need to change.
 *
 * @example
 *   const w = new RatingWidget({ benchId: 'rc-circuit' });
 *   container.append(w.element);
 */
export class RatingWidget {
  /**
   * @param {object} options
   * @param {string} options.benchId  used as localStorage key and future API path
   */
  constructor({ benchId }) {
    this._benchId  = benchId;
    this._stored   = parseInt(storage.get(`rating:${benchId}`), 10) || 0;
    this._hovered  = 0;
    this._aggregate = null; // { average: number, count: number } once loaded

    this._stars = [1, 2, 3, 4, 5].map((n) => {
      const btn = el('button', {
        type: 'button',
        class: 'star',
        'aria-label': `Rate ${n} star${n > 1 ? 's' : ''}`,
      });
      btn.addEventListener('mouseenter', () => { this._hovered = n; this.#render(); });
      btn.addEventListener('mouseleave', () => { this._hovered = 0; this.#render(); });
      btn.addEventListener('click',      () => this.#rate(n));
      // Keyboard: Space/Enter already fire click; arrow keys move focus
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && n < 5) { e.preventDefault(); this._stars[n].focus(); }
        if (e.key === 'ArrowLeft'  && n > 1) { e.preventDefault(); this._stars[n - 2].focus(); }
      });
      return btn;
    });

    this._starsRow   = el('div',  { class: 'rating-stars', role: 'group', 'aria-label': 'Star rating' }, this._stars);
    this._caption    = el('p',    { class: 'rating-caption hint' });
    this._aggregate  = null;
    this._aggEl      = el('p',    { class: 'rating-agg hint', hidden: true });

    this.element = el('div', { class: 'rating-widget' }, [
      this._starsRow,
      this._caption,
      this._aggEl,
    ]);

    this.#render();
    this.#loadAggregate();
  }

  // ── Private helpers ─────────────────────────────────────────────────────────

  #rate(n) {
    this._stored  = n;
    this._hovered = 0;
    storage.set(`rating:${this._benchId}`, n);
    this.#render();
    this.#submitRating(this._benchId, n);
  }

  #render() {
    const display = this._hovered || this._stored;
    this._stars.forEach((btn, i) => {
      const filled = i < display;
      btn.textContent = filled ? '★' : '☆';
      btn.classList.toggle('star--on', filled);
      btn.setAttribute('aria-pressed', String(i < this._stored));
    });

    if (this._hovered) {
      this._caption.textContent = LABELS[this._hovered];
    } else if (this._stored) {
      this._caption.textContent = `Your rating: ${this._stored} ★ · Saved in this browser only.`;
    } else {
      this._caption.textContent = 'Click a star to rate';
    }
  }

  /** Called by #loadAggregate when the backend returns real data. */
  #showAggregate({ average, count }) {
    this._aggEl.textContent = `${average.toFixed(1)} ★ average · ${count} rating${count !== 1 ? 's' : ''}`;
    this._aggEl.hidden = false;
  }

  // ── Backend stubs ────────────────────────────────────────────────────────────
  // Replace these two methods when you wire up a real API.

  async #loadAggregate() {
    // TODO: fetch aggregate from backend, e.g.:
    //   const res   = await fetch(`/api/ratings/${this._benchId}`);
    //   const data  = await res.json(); // { average: 4.2, count: 47 }
    //   this.#showAggregate(data);
    return null;
  }

  async #submitRating(benchId, value) { // eslint-disable-line no-unused-vars
    // TODO: POST rating to backend, e.g.:
    //   await fetch(`/api/ratings/${benchId}`, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ value }),
    //   });
  }
}
