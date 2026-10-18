import { el } from './el.js';

/**
 * A grid of labelled live numbers shown under the canvas.
 */
export class ReadoutPanel {
  /** @param {{key?: string, id?: string, label: string, sym?: boolean}[]} items */
  constructor(items) {
    this.values = new Map();
    this.element = el('div', { class: 'readouts' });
    for (const { key, id, label, sym } of items) {
      const k = key ?? id;
      const value = el('span', { text: '–' });
      this.values.set(k, value);
      // R18: use .sym class on label if sym flag is set, to prevent text-transform
      const labelEl = el('small', { text: label, class: sym ? 'sym' : undefined });
      this.element.append(el('div', { class: 'ro' }, [labelEl, value]));
    }
  }

  /**
   * Updates one readout. Skips the DOM write when nothing changed,
   * so calling this every frame is cheap.
   */
  set(key, text) {
    const node = this.values.get(key);
    if (node && node.textContent !== text) node.textContent = text;
  }
}
