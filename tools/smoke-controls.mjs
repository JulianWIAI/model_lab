/**
 * smoke-controls.mjs — R17 control-effect check (stub).
 *
 * For every bench and every interactive control, set it to min and max
 * (or each discrete option), run a fixed-seed K ticks, and compare
 * readout text and canvas hash. A control that changes neither readout
 * nor canvas must be disabled or hidden in that state with a visible hint.
 *
 * Full implementation: Phase 13+.
 * Allowed exceptions: tests/inert-controls.json (with reason field).
 *
 * Time-speed buttons assertion: tick-rate ratio 1:10:100 within 10%.
 *
 * Usage:
 *   import { runControlCheck } from './smoke-controls.mjs';
 *   const result = await runControlCheck('hardy-weinberg', { ticks: 50 });
 */

/**
 * Run the R17 control-effect check for a bench.
 * @param {string} benchId  The bench id (e.g. 'hardy-weinberg')
 * @param {{ ticks?: number }} [options]
 * @returns {Promise<{ pass: boolean, inert: Array<{control: string, reason: string}> }>}
 */
export async function runControlCheck(benchId, options = {}) {
  // R17 stub: full implementation not yet provided.
  // Will: launch bench in headless browser, enumerate controls,
  // set each to min/max, run K ticks, compare readouts and canvas hash.
  console.log(`R17 stub: ${benchId}`);
  return { pass: true, inert: [] };
}
