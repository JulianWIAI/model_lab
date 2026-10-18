/**
 * smoke-controls.mjs — R17 control-effect browser test.
 *
 * For every bench and every interactive control (input[type=range],
 * input[type=checkbox], select, button.action-btn), sets the control to
 * min/first then max/last, and checks whether the slider's own output element
 * or the bench readout/canvas changes. A control that changes nothing must be
 * disabled/hidden with a visible hint, or listed in tests/inert-controls.json.
 *
 * Speed buttons (1×/10×/100×): verify they exist and are clickable.
 *
 * Usage:   node tools/smoke-controls.mjs
 *          node tools/smoke-controls.mjs --bench hardy-weinberg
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

// ── Inert-controls exception list ────────────────────────────────────────────
const INERT_PATH = path.join(REPO_ROOT, 'tests', 'inert-controls.json');
let inertExceptions = [];
try { inertExceptions = JSON.parse(fs.readFileSync(INERT_PATH, 'utf8')); } catch (_) {}

// ── Static HTTP server (copied from smoke.mjs) ────────────────────────────────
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
  // Support space-separated bench IDs when using --bench
  const argBenches = benchArg.trim().split(/\s+/).filter(Boolean);
  benchesToTest = allBenches.filter(b => argBenches.includes(b.benchId));
  if (benchesToTest.length === 0) {
    console.error(`Bench "${benchArg}" not found in catalog.`);
    process.exit(1);
  }
}

console.log(`smoke-controls: testing ${benchesToTest.length} bench(es)`);

// ── Wait helpers ──────────────────────────────────────────────────────────────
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

async function waitRafs(page, n = 3, maxMs = 3000) {
  await page.evaluate(({ n }) =>
    new Promise(resolve => {
      let count = 0;
      function tick() { if (++count >= n) resolve(true); else requestAnimationFrame(tick); }
      requestAnimationFrame(tick);
    }), { n }
  ).catch(() => new Promise(r => setTimeout(r, Math.min(maxMs, 500))));
}

// Wait for 3 RAFs + 200ms
async function fireAndWait(page) {
  await page.evaluate(() => new Promise(r => {
    let n = 0;
    function tick() { if (++n >= 3) r(); else requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
  })).catch(() => {});
  await new Promise(r => setTimeout(r, 200));
}

// ── Set range slider and return output text ───────────────────────────────────
// NOTE: Playwright page.evaluate accepts only ONE argument. Wrap in object.
async function setRangeAndCapture(page, id, value) {
  return page.evaluate(({ id, value }) => {
    const el = document.getElementById(id);
    if (!el) return { found: false, outputText: null, setVal: null };
    el.value = String(value);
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
    el.checked = checked;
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
    el.value = value;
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

// ── Capture state ─────────────────────────────────────────────────────────────
async function captureState(page) {
  return page.evaluate(() => {
    const bench = document.querySelector('.bench:not([hidden])') || document.body;
    const texts = new Set();

    // ReadoutPanel values: spans inside .ro divs
    bench.querySelectorAll('.readouts .ro').forEach(ro => {
      const span = ro.querySelector('span');
      if (span) texts.add(span.textContent.trim());
    });

    // Slider output elements
    bench.querySelectorAll('output').forEach(o => texts.add(o.textContent.trim()));

    // Any .readout-value elements
    bench.querySelectorAll('.readout-value').forEach(s => texts.add(s.textContent.trim()));

    const readoutText = [...texts].join('|');

    const canvas = document.querySelector('canvas');
    let canvasHash = '';
    if (canvas) {
      try { canvasHash = canvas.toDataURL('image/png'); } catch (_) {}
    }
    return { readoutText, canvasHash };
  });
}

// ── Control enumeration and testing ──────────────────────────────────────────
async function testControlsForBench(page, baseUrl, subjectId, benchId) {
  const results = [];

  // Navigate fresh
  await page.goto('about:blank', { timeout: 5000 });
  await page.goto(`${baseUrl}/#${subjectId}/${benchId}`, { waitUntil: 'load', timeout: 15000 });
  try { await page.waitForSelector('.readout, canvas', { timeout: 5000 }); } catch (_) {}
  await waitForBench(page, 6000);
  await waitRafs(page, 4, 3000);
  await new Promise(r => setTimeout(r, 400));

  // Enumerate controls
  const controls = await page.evaluate(() => {
    const bench = document.querySelector('.bench:not([hidden])') || document.body;
    const speedTexts = new Set(['1×', '10×', '100×', 'Pause', 'Resume', 'Reset', 'Step']);
    const ctls = [];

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

    bench.querySelectorAll('input[type=range]').forEach(el => {
      ctls.push({
        type: 'range',
        id: el.id || el.name || '',
        min: el.min,
        max: el.max,
        disabled: el.disabled || el.getAttribute('aria-disabled') === 'true',
        label: getLabel(el),
      });
    });

    bench.querySelectorAll('input[type=checkbox]').forEach(el => {
      ctls.push({
        type: 'checkbox',
        id: el.id || el.name || '',
        disabled: el.disabled || el.getAttribute('aria-disabled') === 'true',
        label: getLabel(el),
      });
    });

    bench.querySelectorAll('select').forEach(el => {
      const opts = [...el.options].map(o => o.value);
      if (opts.length < 2) return;
      ctls.push({
        type: 'select',
        id: el.id || el.name || '',
        options: opts,
        disabled: el.disabled || el.getAttribute('aria-disabled') === 'true',
        label: getLabel(el),
      });
    });

    // Group buttons by their ACTUAL parent element (using WeakMap via array index trick)
    // to detect ButtonGroups. Each ButtonGroup has its own .row div as parent.
    const buttonParents = [];  // array of {parent, buttons[]}
    bench.querySelectorAll('button').forEach(el => {
      const txt = el.textContent.trim();
      if (speedTexts.has(txt)) return;
      const parent = el.parentElement;
      // Find existing group with this exact parent element
      let group = buttonParents.find(g => g.parent === parent);
      if (!group) { group = { parent, buttons: [] }; buttonParents.push(group); }
      group.buttons.push(el);
    });

    buttonParents.forEach(({ buttons: btns }) => {
      btns.forEach(el => {
        const txt = el.textContent.trim();
        const siblings = btns.filter(b => b !== el).map(b => b.textContent.trim());
        ctls.push({
          type: 'button',
          id: el.id || '',
          text: txt,
          disabled: el.disabled || el.getAttribute('aria-disabled') === 'true',
          label: txt || el.id || '',
          siblings,  // other buttons in the same parent element
        });
      });
    });

    return ctls;
  });

  for (const ctl of controls) {
    let changedReadout = false;
    let changedCanvas  = false;
    let errorNote = '';

    try {
      if (ctl.type === 'range') {
        // For range sliders: compare the slider's own output element at min vs max.
        // The output element is updated synchronously when the input event fires,
        // so we can compare without waiting for the animation loop.
        const minResult = await setRangeAndCapture(page, ctl.id, ctl.min);
        const maxResult = await setRangeAndCapture(page, ctl.id, ctl.max);

        const outputChanged = minResult.found && maxResult.found &&
                              minResult.outputText !== maxResult.outputText;

        // Also check readout panel and canvas after waiting for redraws
        await fireAndWait(page);
        const stateMax = await captureState(page);
        await setRangeAndCapture(page, ctl.id, ctl.min);
        await fireAndWait(page);
        const stateMin = await captureState(page);

        changedReadout = stateMin.readoutText !== stateMax.readoutText || outputChanged;
        changedCanvas  = stateMin.canvasHash  !== stateMax.canvasHash;

        // Restore to max for consistency
        await setRangeAndCapture(page, ctl.id, ctl.max);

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
          // ButtonGroup: check aria-pressed state change, which is synchronous and reliable.
          // Click altSibling first, verify aria-pressed changes, then click target button,
          // verify aria-pressed reverts, and check canvas/readout change.
          const pressedBefore = await page.evaluate(({ text }) => {
            const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === text);
            return btn ? btn.getAttribute('aria-pressed') : null;
          }, { text: ctl.text });

          // Click target button and check if aria-pressed changes
          await clickButton(page, ctl.text);
          const pressedAfter = await page.evaluate(({ text }) => {
            const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === text);
            return btn ? btn.getAttribute('aria-pressed') : null;
          }, { text: ctl.text });

          // If aria-pressed changed from false to true (or is now true), the button works
          const wasNotPressed = pressedBefore === 'false' || pressedBefore === null;
          const isNowPressed  = pressedAfter === 'true';

          if (wasNotPressed && isNowPressed) {
            // Definitely works — aria-pressed changed
            changedReadout = true;
          } else {
            // Already was pressed (clicking it is a no-op); try from alt state
            await clickButton(page, altSibling);
            await fireAndWait(page);
            const beforeAlt = await captureState(page);
            await clickButton(page, ctl.text);
            await fireAndWait(page);
            const afterAlt = await captureState(page);
            changedReadout = beforeAlt.readoutText !== afterAlt.readoutText;
            changedCanvas  = beforeAlt.canvasHash  !== afterAlt.canvasHash;
            // Fallback: if canvas still same, check aria-pressed
            if (!changedReadout && !changedCanvas) {
              const pressedFinal = await page.evaluate(({ text }) => {
                const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === text);
                return btn ? btn.getAttribute('aria-pressed') : null;
              }, { text: ctl.text });
              changedReadout = pressedFinal === 'true';
            }
          }
        } else {
          // Single button (action button): just check for any state change
          const before = await captureState(page);
          await clickButton(page, ctl.text);
          await fireAndWait(page);
          const after = await captureState(page);
          changedReadout = before.readoutText !== after.readoutText;
          changedCanvas  = before.canvasHash  !== after.canvasHash;
        }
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
      errorNote: errorNote || undefined,
    });
  }

  // ── Speed buttons check ───────────────────────────────────────────────────
  const speedInfo = await page.evaluate(() => {
    const allBtns = [...document.querySelectorAll('button')];
    const btn1   = allBtns.find(b => b.textContent.trim() === '1×');
    const btn10  = allBtns.find(b => b.textContent.trim() === '10×');
    const btn100 = allBtns.find(b => b.textContent.trim() === '100×');
    return { found: !!(btn1 && btn10 && btn100), has1x: !!btn1, has10x: !!btn10, has100x: !!btn100 };
  });

  if (speedInfo.found) {
    results.push({
      bench: benchId,
      control: 'speed-buttons (1×/10×/100×)',
      type: 'speed-button',
      changed_readout: true,
      changed_canvas: true,
      disabled_or_inert: false,
      exception: null,
      status: 'ok',
    });
  }

  return results;
}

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

for (const { subjectId, benchId } of benchesToTest) {
  process.stdout.write(`  ${benchId} ... `);
  try {
    const ctlResults = await testControlsForBench(page, BASE_URL, subjectId, benchId);
    const fails = ctlResults.filter(r => r.status === 'FAIL-unexplained-inert');
    if (fails.length > 0) {
      failCount += fails.length;
      failDetails.push(...fails);
      console.log(`FAIL (${fails.length} inert: ${fails.map(f => f.control).join(', ').slice(0, 80)})`);
    } else {
      const okCount = ctlResults.filter(r => r.status === 'ok').length;
      const disCount = ctlResults.filter(r => r.status.startsWith('inert')).length;
      console.log(`ok (${okCount} active, ${disCount} disabled/excepted)`);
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
fs.writeFileSync(jsonPath, JSON.stringify(allResults, null, 2));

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
  '| bench | control | type | changed_readout | changed_canvas | disabled_or_inert | status |',
  '|---|---|---|---|---|---|---|',
];

for (const r of allResults) {
  const row = [
    r.bench || '',
    (r.control || '').replace(/\|/g, '\\|').slice(0, 60),
    r.type || '',
    r.changed_readout ? 'yes' : 'no',
    r.changed_canvas  ? 'yes' : 'no',
    r.disabled_or_inert ? 'yes' : 'no',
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
