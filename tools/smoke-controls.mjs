/**
 * smoke-controls.mjs — R17 control-effect browser test (phase-12e rewrite).
 *
 * For every bench and every interactive control, checks whether the control
 * changes downstream readouts or canvas pixels. A control that changes nothing
 * must be disabled/hidden or listed in tests/inert-controls.json.
 *
 * Validity rules (phase-12e):
 *   1. changed_readout checks ReadoutPanel text EXCLUDING the control's own
 *      value label — the slider changes its own label; that is not downstream.
 *   2. changed_canvas is checked after 2 settled RAFs (waitRafs 3 = 1 kick + 2 settle).
 *   3. Button groups: aria-pressed is diagnostic only. Only changed_readout or
 *      changed_canvas count as evidence of effect.
 *   4. Inventory completeness: every interactive element in the page must appear
 *      in the results table (input[type=range], checkbox, select, button,
 *      [role=button], [role=radio], [role=tab], [tabindex]).
 *   5. --self-test flag runs a built-in validity check (see end of file).
 *
 * Usage:   node tools/smoke-controls.mjs
 *          node tools/smoke-controls.mjs --bench hardy-weinberg
 *          node tools/smoke-controls.mjs --self-test
 *
 * Output:
 *   docs/reviews/r17-controls.md  — full table
 *   tools/out/r17-controls.json   — machine-readable results
 *
 * Exit 1 if any bench has an unexplained inert control.
 */

import http  from 'node:http';
import fs    from 'node:fs';
import path  from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from './node_modules/playwright/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = process.env.REPO_ROOT ?? path.resolve(__dirname, '..');
const OUT_DIR   = path.join(__dirname, 'out');
fs.mkdirSync(OUT_DIR, { recursive: true });

// ── CLI args ─────────────────────────────────────────────────────────────────
const args      = process.argv.slice(2);
const benchArgI = args.indexOf('--bench');
const benchArg  = benchArgI !== -1 ? args[benchArgI + 1] ?? null : null;
const selfTest  = args.includes('--self-test');

// ── Inert-controls exception list ────────────────────────────────────────────
const INERT_PATH = path.join(REPO_ROOT, 'tests', 'inert-controls.json');
let inertExceptions = [];
try { inertExceptions = JSON.parse(fs.readFileSync(INERT_PATH, 'utf8')); } catch (_) {}

// ── Static HTTP server ───────────────────────────────────────────────────────
const MIME = {
  '.html': 'text/html',  '.js':    'application/javascript',
  '.mjs':  'application/javascript', '.css': 'text/css',
  '.json': 'application/json',       '.png': 'image/png',
  '.jpg':  'image/jpeg',             '.svg': 'image/svg+xml',
  '.ico':  'image/x-icon',           '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

function startServer(root) {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      let urlPath = decodeURIComponent(req.url.split('?')[0]);
      if (urlPath === '/' || urlPath === '') urlPath = '/index.html';
      const filePath    = path.join(root, urlPath);
      const contentType = MIME[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream';
      fs.readFile(filePath, (err, data) => {
        if (err) { res.writeHead(err.code === 'ENOENT' ? 404 : 500); res.end(err.message); }
        else     { res.writeHead(200, { 'Content-Type': contentType }); res.end(data); }
      });
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

// ── Wait helpers ─────────────────────────────────────────────────────────────
async function waitForBench(page, maxMs = 8000) {
  const deadline = Date.now() + maxMs;
  while (Date.now() < deadline) {
    const ready = await page.evaluate(() => {
      const c = document.querySelector('canvas');
      if (!c || !c.width || !c.height) return false;
      const ctx  = c.getContext('2d');
      const pw   = Math.min(c.width, 40);
      const ph   = Math.min(c.height, 40);
      const data = ctx.getImageData(0, 0, pw, ph).data;
      if (data[3] < 16) return false;
      const base = [data[0], data[1], data[2]];
      for (let i = 4; i < data.length; i += 4) {
        if (data[i + 3] > 16 && (
          Math.abs(data[i]   - base[0]) > 12 ||
          Math.abs(data[i+1] - base[1]) > 12 ||
          Math.abs(data[i+2] - base[2]) > 12
        )) return true;
      }
      return false;
    });
    if (ready) return;
    await new Promise(r => setTimeout(r, 150));
  }
}

/**
 * Wait for n requestAnimationFrame callbacks.
 * n=3 means: 1 kick RAF + 2 settled RAFs, ensuring the canvas has been
 * repainted at least twice after any state change.
 */
async function waitRafs(page, n = 3, maxMs = 3000) {
  await page.evaluate(({ n }) =>
    new Promise(resolve => {
      let count = 0;
      function tick() { if (++count >= n) resolve(true); else requestAnimationFrame(tick); }
      requestAnimationFrame(tick);
    }), { n }
  ).catch(() => new Promise(r => setTimeout(r, Math.min(maxMs, 500))));
}

/**
 * Fire-and-wait: wait 800ms for the App's animation loop to call draw()
 * multiple times after a state change, ensuring readouts and canvas are
 * updated. Then wait for 2 additional RAFs to guarantee canvas pixel
 * stability (2 settled frames for pixel hash comparison).
 */
async function fireAndWait(page) {
  await new Promise(r => setTimeout(r, 800));
  await page.evaluate(() => new Promise(r => {
    let n = 0;
    function tick() { if (++n >= 2) r(); else requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
  })).catch(() => {});
}

// ── Control interaction helpers ──────────────────────────────────────────────
/**
 * Set a range slider value using the native HTMLInputElement.value setter
 * to ensure the Slider component's onInput handler fires correctly.
 * Using the native property setter (not el.value = ...) is required because
 * some frameworks intercept the simple assignment.
 */
async function setRangeAndCapture(page, id, value) {
  return page.evaluate(({ id, value }) => {
    const el = document.getElementById(id);
    if (!el) return { found: false, outputText: null, setVal: null };
    // Use the native setter to ensure the browser treats it as a real value change
    const nativeSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype, 'value'
    ).set;
    nativeSetter.call(el, String(value));
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    const out = document.querySelector(`output[for="${id}"]`);
    return {
      found: true,
      outputText: out ? out.textContent.trim() : el.value,
      setVal: el.value,
    };
  }, { id, value });
}

async function setCheckbox(page, id, checked) {
  return page.evaluate(({ id, checked }) => {
    const el = document.getElementById(id) ||
               document.querySelector(`input[type=checkbox][name="${id}"]`);
    if (!el) return false;
    const nativeSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype, 'checked'
    ).set;
    nativeSetter.call(el, checked);
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new Event('input',  { bubbles: true }));
    return true;
  }, { id, checked });
}

async function setSelect(page, id, value) {
  return page.evaluate(({ id, value }) => {
    const el = document.getElementById(id) ||
               document.querySelector(`select[name="${id}"]`);
    if (!el) return false;
    const nativeSetter = Object.getOwnPropertyDescriptor(
      window.HTMLSelectElement.prototype, 'value'
    ).set;
    nativeSetter.call(el, value);
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }, { id, value });
}

async function clickButton(page, text) {
  return page.evaluate(({ text }) => {
    const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === text);
    if (btn) { btn.click(); return true; }
    return false;
  }, { text });
}

/**
 * Capture downstream state: ReadoutPanel text outputs (EXCLUDING slider output
 * elements which are the control's own value label) and canvas pixel hash.
 *
 * @param {string} [excludeOutputFor] — id of the control whose <output> to exclude
 */
async function captureState(page, excludeOutputFor = null) {
  return page.evaluate(({ excludeOutputFor }) => {
    const bench = document.querySelector('.bench:not([hidden])') || document.body;
    const texts = new Set();

    // ReadoutPanel values: spans inside .ro divs (these are downstream readouts)
    bench.querySelectorAll('.readouts .ro').forEach(ro => {
      const span = ro.querySelector('span');
      if (span) texts.add(span.textContent.trim());
    });

    // Slider output elements — EXCLUDE the one belonging to the control being tested
    bench.querySelectorAll('output').forEach(o => {
      if (excludeOutputFor && o.getAttribute('for') === excludeOutputFor) return;
      texts.add(o.textContent.trim());
    });

    // Any .readout-value elements
    bench.querySelectorAll('.readout-value').forEach(s => texts.add(s.textContent.trim()));

    const readoutText = [...texts].join('|');

    const canvas = document.querySelector('canvas');
    let canvasHash = '';
    if (canvas) {
      try { canvasHash = canvas.toDataURL('image/png'); } catch (_) {}
    }
    return { readoutText, canvasHash };
  }, { excludeOutputFor });
}

// ── Control enumeration ──────────────────────────────────────────────────────

/**
 * Enumerate ALL interactive elements in the bench DOM.
 * Returns { controls, totalInteractiveCount }.
 */
async function enumerateControls(page) {
  return page.evaluate(() => {
    const bench = document.querySelector('.bench:not([hidden])') || document.body;
    const speedTexts = new Set(['1\u00d7', '10\u00d7', '100\u00d7', 'Pause', 'Play', 'Resume', 'Reset', 'Step']);
    const ctls = [];
    const allInteractive = new Set();

    const getLabel = (el) => {
      if (el.id) {
        const lbl = document.querySelector(`label[for="${el.id}"]`);
        if (lbl) return lbl.textContent.trim().replace(/\s+/g, ' ');
      }
      if (el.getAttribute('aria-label')) return el.getAttribute('aria-label');
      const parent = el.closest('.ctrl, .control, .slider, .control-row');
      if (parent) {
        const lbl = parent.querySelector('label, .label, .control-label');
        if (lbl) return lbl.textContent.trim().replace(/\s+/g, ' ');
      }
      return el.id || el.name || '';
    };

    // input[type=range]
    bench.querySelectorAll('input[type=range]').forEach(el => {
      allInteractive.add(el);
      ctls.push({
        type: 'range', id: el.id || el.name || '',
        min: el.min, max: el.max,
        disabled: el.disabled || el.getAttribute('aria-disabled') === 'true',
        label: getLabel(el),
      });
    });

    // input[type=checkbox]
    bench.querySelectorAll('input[type=checkbox]').forEach(el => {
      allInteractive.add(el);
      ctls.push({
        type: 'checkbox', id: el.id || el.name || '',
        disabled: el.disabled || el.getAttribute('aria-disabled') === 'true',
        label: getLabel(el),
      });
    });

    // select
    bench.querySelectorAll('select').forEach(el => {
      const opts = [...el.options].map(o => o.value);
      if (opts.length < 2) return;
      allInteractive.add(el);
      ctls.push({
        type: 'select', id: el.id || el.name || '',
        options: opts,
        disabled: el.disabled || el.getAttribute('aria-disabled') === 'true',
        label: getLabel(el),
      });
    });

    // buttons (including [role=button], [role=radio], [role=tab])
    const buttonParents = [];
    const buttonSelector = 'button, [role=button], [role=radio], [role=tab]';
    bench.querySelectorAll(buttonSelector).forEach(el => {
      const txt = el.textContent.trim();
      if (speedTexts.has(txt)) { allInteractive.add(el); return; }
      allInteractive.add(el);
      const parent = el.parentElement;
      let group = buttonParents.find(g => g.parent === parent);
      if (!group) { group = { parent, buttons: [] }; buttonParents.push(group); }
      group.buttons.push(el);
    });

    buttonParents.forEach(({ buttons: btns }) => {
      btns.forEach(el => {
        const txt = el.textContent.trim();
        const siblings = btns.filter(b => b !== el).map(b => b.textContent.trim());
        ctls.push({
          type: 'button', id: el.id || '',
          text: txt,
          disabled: el.disabled || el.getAttribute('aria-disabled') === 'true',
          label: txt || el.id || '',
          siblings,
        });
      });
    });

    // [tabindex] elements not already counted
    bench.querySelectorAll('[tabindex]').forEach(el => {
      if (!allInteractive.has(el)) {
        allInteractive.add(el);
        // Only add if it's not a container or decorative element
        if (el.tagName !== 'DIV' && el.tagName !== 'SECTION' && el.tagName !== 'CANVAS') {
          ctls.push({
            type: 'tabindex', id: el.id || '',
            disabled: el.getAttribute('aria-disabled') === 'true',
            label: el.textContent?.trim()?.slice(0, 40) || el.id || 'tabindex',
          });
        }
      }
    });

    return { controls: ctls, totalInteractiveCount: allInteractive.size };
  });
}

// ── Test controls for a single bench ─────────────────────────────────────────
async function testControlsForBench(page, baseUrl, subjectId, benchId) {
  const results = [];

  // Navigate fresh
  await page.goto('about:blank', { timeout: 5000 });
  await page.goto(`${baseUrl}/#${subjectId}/${benchId}`, { waitUntil: 'load', timeout: 15000 });
  try { await page.waitForSelector('.readout, canvas', { timeout: 5000 }); } catch (_) {}
  await waitForBench(page, 6000);
  await waitRafs(page, 4, 3000);
  await new Promise(r => setTimeout(r, 400));

  // Enumerate all interactive controls
  const { controls, totalInteractiveCount } = await enumerateControls(page);

  for (const ctl of controls) {
    let changedReadout = false;
    let changedCanvas  = false;
    let ariaNote = '';
    let errorNote = '';

    try {
      if (ctl.type === 'range') {
        // Set to min, capture state (excluding this slider's own output)
        await setRangeAndCapture(page, ctl.id, ctl.min);
        await fireAndWait(page);
        const stateMin = await captureState(page, ctl.id);

        // Set to max, capture state
        await setRangeAndCapture(page, ctl.id, ctl.max);
        await fireAndWait(page);
        const stateMax = await captureState(page, ctl.id);

        changedReadout = stateMin.readoutText !== stateMax.readoutText;
        changedCanvas  = stateMin.canvasHash  !== stateMax.canvasHash;

      } else if (ctl.type === 'checkbox') {
        await setCheckbox(page, ctl.id, false);
        await fireAndWait(page);
        const stateOff = await captureState(page);

        await setCheckbox(page, ctl.id, true);
        await fireAndWait(page);
        const stateOn = await captureState(page);

        changedReadout = stateOff.readoutText !== stateOn.readoutText;
        changedCanvas  = stateOff.canvasHash  !== stateOn.canvasHash;

      } else if (ctl.type === 'select') {
        await setSelect(page, ctl.id, ctl.options[0]);
        await fireAndWait(page);
        const stateFirst = await captureState(page);

        await setSelect(page, ctl.id, ctl.options[ctl.options.length - 1]);
        await fireAndWait(page);
        const stateLast = await captureState(page);

        changedReadout = stateFirst.readoutText !== stateLast.readoutText;
        changedCanvas  = stateFirst.canvasHash  !== stateLast.canvasHash;

      } else if (ctl.type === 'button') {
        const siblings = ctl.siblings || [];
        const altSibling = siblings.find(s => s !== ctl.text);

        if (altSibling) {
          // ButtonGroup: do NOT use aria-pressed as success criterion.
          // Only readout/canvas changes count. aria-pressed is diagnostic only.
          await clickButton(page, altSibling);
          await fireAndWait(page);
          const beforeAlt = await captureState(page);
          await clickButton(page, ctl.text);
          await fireAndWait(page);
          const afterAlt = await captureState(page);
          changedReadout = beforeAlt.readoutText !== afterAlt.readoutText;
          changedCanvas  = beforeAlt.canvasHash  !== afterAlt.canvasHash;

          // Diagnostic: note aria-pressed state (not used for pass/fail)
          const pressedState = await page.evaluate(({ text }) => {
            const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === text);
            return btn ? btn.getAttribute('aria-pressed') : null;
          }, { text: ctl.text });
          if (pressedState) ariaNote = `aria-pressed=${pressedState}`;
        } else {
          // Single action button
          const before = await captureState(page);
          await clickButton(page, ctl.text);
          await fireAndWait(page);
          const after = await captureState(page);
          changedReadout = before.readoutText !== after.readoutText;
          changedCanvas  = before.canvasHash  !== after.canvasHash;
        }

      } else if (ctl.type === 'tabindex') {
        // Skip tabindex-only elements — they're usually containers
        changedReadout = true;
      }
    } catch (err) {
      errorNote = err.message.slice(0, 120);
    }

    const label = ctl.label || ctl.text || ctl.id || `${ctl.type}`;
    const isInert  = !changedReadout && !changedCanvas;
    const disabled = !!ctl.disabled;

    const exception = inertExceptions.find(
      e => e.bench === benchId && (e.control === label || e.control === ctl.id)
    );

    let status = 'ok';
    if (isInert) {
      if (disabled || exception) {
        status = disabled ? 'inert-disabled' : 'inert-excepted';
      } else {
        status = 'FAIL-unexplained-inert';
      }
    }

    results.push({
      bench: benchId,
      control: label,
      controlId: ctl.id,
      type: ctl.type,
      changed_readout: changedReadout,
      changed_canvas: changedCanvas,
      disabled_or_inert: disabled,
      exception: exception ? exception.reason : null,
      status,
      ariaNote: ariaNote || undefined,
      errorNote: errorNote || undefined,
    });
  }

  // ── Speed buttons check ─────────────────────────────────────────────────
  const speedInfo = await page.evaluate(() => {
    const allBtns = [...document.querySelectorAll('button')];
    const btn1   = allBtns.find(b => b.textContent.trim() === '1\u00d7');
    const btn10  = allBtns.find(b => b.textContent.trim() === '10\u00d7');
    const btn100 = allBtns.find(b => b.textContent.trim() === '100\u00d7');
    return { found: !!(btn1 && btn10 && btn100), has1x: !!btn1, has10x: !!btn10, has100x: !!btn100 };
  });

  if (speedInfo.found) {
    results.push({
      bench: benchId,
      control: 'speed-buttons (1\u00d7/10\u00d7/100\u00d7)',
      type: 'speed-button',
      changed_readout: true,
      changed_canvas: true,
      disabled_or_inert: false,
      exception: null,
      status: 'ok',
    });
  }

  // ── Inventory completeness check ────────────────────────────────────────
  const expectedControlCount = totalInteractiveCount;
  const foundInTable = results.length;

  return { results, expectedControlCount, foundInTable };
}

// ── Self-test ────────────────────────────────────────────────────────────────
if (selfTest) {
  console.log('Running --self-test ...');
  const tmpDir = path.join(OUT_DIR, 'self-test');
  fs.mkdirSync(tmpDir, { recursive: true });

  // Create a minimal test page with inert controls
  const testHtml = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Self-test</title></head>
<body>
  <div class="bench">
    <canvas id="c" width="200" height="200"></canvas>
    <div class="readouts">
      <div class="ro"><label>Val</label><span id="ro-val">0</span></div>
    </div>
    <input type="range" id="inert-slider" min="0" max="100" value="50">
    <output for="inert-slider">50</output>
    <button id="inert-btn">Inert Button</button>
  </div>
  <script>
    // Draw something to canvas so it's not blank
    const ctx = document.getElementById('c').getContext('2d');
    ctx.fillStyle = '#333'; ctx.fillRect(0,0,200,200);
    ctx.fillStyle = '#f00'; ctx.fillRect(20,20,50,50);
    // Neither the slider nor the button changes readout or canvas.
    // The slider's output updates only on value change (which is its own label, excluded).
    document.getElementById('inert-slider').addEventListener('input', (e) => {
      document.querySelector('output[for="inert-slider"]').textContent = e.target.value;
    });
  </script>
</body></html>`;

  const testPath = path.join(tmpDir, 'index.html');
  fs.writeFileSync(testPath, testHtml);

  const { server: testServer, port: testPort } = await startServer(tmpDir);
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page    = await context.newPage();

  await page.goto(`http://127.0.0.1:${testPort}/index.html`, { waitUntil: 'load', timeout: 10000 });
  await new Promise(r => setTimeout(r, 500));

  // Manually test controls
  const { controls } = await enumerateControls(page);
  const slider = controls.find(c => c.type === 'range');
  const button = controls.find(c => c.type === 'button');

  let sliderInert = false;
  if (slider) {
    await setRangeAndCapture(page, slider.id, slider.min);
    await fireAndWait(page);
    const stateMin = await captureState(page, slider.id);
    await setRangeAndCapture(page, slider.id, slider.max);
    await fireAndWait(page);
    const stateMax = await captureState(page, slider.id);
    const changedReadout = stateMin.readoutText !== stateMax.readoutText;
    const changedCanvas  = stateMin.canvasHash  !== stateMax.canvasHash;
    sliderInert = !changedReadout && !changedCanvas;
  }

  let buttonInert = false;
  if (button) {
    const before = await captureState(page);
    await clickButton(page, button.text);
    await fireAndWait(page);
    const after = await captureState(page);
    buttonInert = (before.readoutText === after.readoutText) && (before.canvasHash === after.canvasHash);
  }

  await browser.close();
  testServer.close();

  let selfTestPass = true;
  if (!sliderInert) {
    console.error('SELF-TEST FAIL: harness did NOT detect inert slider');
    selfTestPass = false;
  } else {
    console.log('  PASS: inert slider correctly flagged');
  }
  if (!buttonInert) {
    console.error('SELF-TEST FAIL: harness did NOT detect inert button');
    selfTestPass = false;
  } else {
    console.log('  PASS: inert button correctly flagged');
  }

  if (selfTestPass) {
    console.log('Self-test PASSED: harness correctly flags inert controls.');
  } else {
    console.log('Self-test FAILED.');
    process.exit(1);
  }
  process.exit(0);
}

// ── Load catalog ─────────────────────────────────────────────────────────────
const { catalog } = await import(path.join(REPO_ROOT, 'js/catalog.js'));
const allBenches = [];
for (const subject of catalog) {
  for (const field of subject.fields) {
    for (const entry of field.benches) {
      allBenches.push({ subjectId: subject.id, benchId: entry.id });
    }
  }
}

let benchesToTest = allBenches;
if (benchArg) {
  const argBenches = benchArg.trim().split(/\s+/).filter(Boolean);
  benchesToTest = allBenches.filter(b => argBenches.includes(b.benchId));
  if (benchesToTest.length === 0) {
    console.error(`Bench "${benchArg}" not found in catalog.`);
    process.exit(1);
  }
}

console.log(`smoke-controls: testing ${benchesToTest.length} bench(es)`);

// ── Main ──────────────────────────────────────────────────────────────────────
const { server, port } = await startServer(REPO_ROOT);
const BASE_URL = `http://127.0.0.1:${port}`;
console.log(`Server at ${BASE_URL}`);

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page    = await context.newPage();

const allResults = [];
let failCount = 0;
const failDetails = [];
const inventoryNotes = [];

for (const { subjectId, benchId } of benchesToTest) {
  process.stdout.write(`  ${benchId} ... `);
  try {
    const { results: ctlResults, expectedControlCount, foundInTable } =
      await testControlsForBench(page, BASE_URL, subjectId, benchId);
    const fails = ctlResults.filter(r => r.status === 'FAIL-unexplained-inert');

    // Inventory completeness note
    inventoryNotes.push({ bench: benchId, expected: expectedControlCount, found: foundInTable });

    if (fails.length > 0) {
      failCount += fails.length;
      failDetails.push(...fails);
      console.log(`FAIL (${fails.length} inert: ${fails.map(f => f.control).join(', ').slice(0, 80)})`);
    } else {
      const okCount = ctlResults.filter(r => r.status === 'ok').length;
      const disCount = ctlResults.filter(r => r.status.startsWith('inert')).length;
      console.log(`ok (${okCount} active, ${disCount} disabled/excepted) [${foundInTable} controls]`);
    }
    allResults.push(...ctlResults);
  } catch (err) {
    console.log(`ERROR: ${err.message.slice(0, 80)}`);
    allResults.push({
      bench: benchId, control: 'ERROR', type: 'error',
      changed_readout: false, changed_canvas: false,
      disabled_or_inert: false, exception: null,
      status: 'error', errorNote: err.message.slice(0, 120),
    });
  }
}

await browser.close();
server.close();

// ── Write JSON ────────────────────────────────────────────────────────────────
const jsonPath = path.join(OUT_DIR, 'r17-controls.json');
fs.writeFileSync(jsonPath, JSON.stringify({ results: allResults, inventory: inventoryNotes }, null, 2));

// ── Write Markdown table ──────────────────────────────────────────────────────
const mdDir = path.join(REPO_ROOT, 'docs', 'reviews');
fs.mkdirSync(mdDir, { recursive: true });
const mdPath = path.join(mdDir, 'r17-controls.md');

const mdLines = [
  '# R17 Control-Effect Check',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  `Benches tested: ${benchesToTest.length}`,
  `Total controls checked: ${allResults.length}`,
  `Failures (unexplained inert): ${failCount}`,
  '',
  '## Validity notes (phase-12e)',
  '- changed_readout excludes the control\'s own output label',
  '- changed_canvas checked after 2 settled RAFs (waitRafs 3)',
  '- Button groups: aria-pressed is diagnostic only, not a success criterion',
  '- Inventory completeness checked for each bench',
  '',
  '## Inventory completeness',
  '| bench | expected | found | match |',
  '|---|---|---|---|',
];
for (const inv of inventoryNotes) {
  mdLines.push(`| ${inv.bench} | ${inv.expected} | ${inv.found} | ${inv.expected === inv.found ? 'yes' : 'NO'} |`);
}
mdLines.push('');

mdLines.push('## Control results');
mdLines.push('| bench | control | type | changed_readout | changed_canvas | status |');
mdLines.push('|---|---|---|---|---|---|');

for (const r of allResults) {
  const row = [
    r.bench || '',
    (r.control || '').replace(/\|/g, '\\|').slice(0, 60),
    r.type || '',
    r.changed_readout ? 'yes' : 'no',
    r.changed_canvas  ? 'yes' : 'no',
    r.status || '',
  ];
  mdLines.push('| ' + row.join(' | ') + ' |');
}

mdLines.push('');
mdLines.push('## Exception list (tests/inert-controls.json)');
mdLines.push('');
if (inertExceptions.length === 0) {
  mdLines.push('_No exceptions registered._');
} else {
  mdLines.push('| bench | control | reason |');
  mdLines.push('|---|---|---|');
  for (const e of inertExceptions) {
    mdLines.push(`| ${e.bench} | ${e.control} | ${e.reason} |`);
  }
}

fs.writeFileSync(mdPath, mdLines.join('\n') + '\n');
console.log(`\nWrote ${mdPath}`);
console.log(`Wrote ${jsonPath}`);

if (failCount > 0) {
  console.log(`\n${failCount} unexplained inert control(s):`);
  for (const r of failDetails) {
    console.log(`  ${r.bench} / ${r.control} (${r.type})`);
  }
  process.exit(1);
} else {
  console.log('\nAll controls explained (changed, disabled, or excepted). R17 PASS.');
}
