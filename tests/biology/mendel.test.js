/**
 * Tests for MendelModel.
 * Key results: 3:1 ratio, chi-square p-values.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MendelModel } from '../../js/benches/biology/genetics/mendel/MendelModel.js';

test('monohybrid Aa×Aa complete dominance gives 3:1 phenotype ratio', () => {
  const m = new MendelModel();
  m.crossType = 'mono';
  m.dominance = 'complete';
  m.parentA = 'Aa';
  m.parentB = 'Aa';
  const { phenotypeRatios } = m.punnettSquare();
  // Should have 2 phenotypes: A_ (0.75) and aa (0.25)
  assert.equal(phenotypeRatios.length, 2);
  const dominant = phenotypeRatios.find(r => r.label.includes('_') || r.label.includes('A'));
  const recessive = phenotypeRatios.find(r => r.label === 'aa');
  assert.ok(dominant, 'should have a dominant phenotype');
  assert.ok(recessive, 'should have a recessive phenotype');
  assert.ok(Math.abs(dominant.p - 0.75) < 0.001, `dominant p = ${dominant.p}, expected 0.75`);
  assert.ok(Math.abs(recessive.p - 0.25) < 0.001, `recessive p = ${recessive.p}, expected 0.25`);
});

test('monohybrid Aa×Aa incomplete dominance gives 3 phenotypes (1:2:1)', () => {
  const m = new MendelModel();
  m.crossType = 'mono';
  m.dominance = 'incomplete';
  m.parentA = 'Aa';
  m.parentB = 'Aa';
  const { phenotypeRatios } = m.punnettSquare();
  assert.equal(phenotypeRatios.length, 3, `expected 3 phenotypes, got ${phenotypeRatios.length}`);
});

test('dihybrid AaBb×AaBb complete dominance gives 9:3:3:1', () => {
  const m = new MendelModel();
  m.crossType = 'di';
  m.dominance = 'complete';
  m.recombFreq = 0.5;
  m.parentA = 'AaBb';
  m.parentB = 'AaBb';
  const { phenotypeRatios } = m.punnettSquare();
  assert.equal(phenotypeRatios.length, 4, `expected 4 phenotypes, got ${phenotypeRatios.length}`);
  phenotypeRatios.sort((a, b) => b.p - a.p);
  assert.ok(Math.abs(phenotypeRatios[0].p - 9/16) < 0.001, `A_B_ p = ${phenotypeRatios[0].p}, expected 9/16`);
  assert.ok(Math.abs(phenotypeRatios[1].p - 3/16) < 0.001);
  assert.ok(Math.abs(phenotypeRatios[2].p - 3/16) < 0.001);
  assert.ok(Math.abs(phenotypeRatios[3].p - 1/16) < 0.001);
});

test('chiSquarePValue(3.84, 1) ≈ 0.05', () => {
  const p = MendelModel.chiSquarePValue(3.84, 1);
  assert.ok(Math.abs(p - 0.05) < 0.005, `p = ${p}, expected ~0.05`);
});

// ── A2-1a: incomplete dominance vs codominance ─────────────────────────────

test('incomplete dominance: Aa phenotype label is "intermediate"', () => {
  const m = new MendelModel();
  m.crossType = 'mono';
  m.dominance = 'incomplete';
  m.parentA = 'Aa';
  m.parentB = 'Aa';
  const { phenotypeRatios } = m.punnettSquare();
  const het = phenotypeRatios.find(r => r.label === 'intermediate');
  assert.ok(het, `expected "intermediate" phenotype, got: ${phenotypeRatios.map(r => r.label).join(',')}`);
});

test('codominance: Aa phenotype label is "both expressed"', () => {
  const m = new MendelModel();
  m.crossType = 'mono';
  m.dominance = 'codominance';
  m.parentA = 'Aa';
  m.parentB = 'Aa';
  const { phenotypeRatios } = m.punnettSquare();
  const het = phenotypeRatios.find(r => r.label === 'both expressed');
  assert.ok(het, `expected "both expressed" phenotype, got: ${phenotypeRatios.map(r => r.label).join(',')}`);
});

// ── A2-1b: row header alignment (model rows vs gametes) ────────────────────

test('row headers equal number of data rows (mono)', () => {
  const m = new MendelModel();
  m.crossType = 'mono';
  m.parentA = 'Aa';
  m.parentB = 'Aa';
  const { cells, gameteB } = m.punnettSquare();
  assert.strictEqual(gameteB.length, cells.length,
    `gameteB.length=${gameteB.length} must equal cells.length=${cells.length}`);
});

// ── A2-1c: always Aa, never aA ─────────────────────────────────────────────

test('no genotype string matches ^[a-z][A-Z] pattern (lowercase before uppercase)', () => {
  const m = new MendelModel();
  const re = /^[a-z][A-Z]/;
  // Test mono
  m.crossType = 'mono';
  m.parentA = 'Aa'; m.parentB = 'Aa';
  const pq1 = m.punnettSquare();
  for (const row of pq1.cells) {
    for (const geno of row) {
      assert.ok(!re.test(geno), `genotype "${geno}" has lowercase before uppercase`);
    }
  }
  // Test di
  m.crossType = 'di';
  m.parentA = 'AaBb'; m.parentB = 'AaBb';
  m.recombFreq = 0.5;
  const pq2 = m.punnettSquare();
  for (const row of pq2.cells) {
    for (const geno of row) {
      // Check locus A and locus B
      assert.ok(!re.test(geno.slice(0, 2)), `locus A "${geno.slice(0,2)}" has lowercase before uppercase`);
      assert.ok(!re.test(geno.slice(2, 4)), `locus B "${geno.slice(2,4)}" has lowercase before uppercase`);
    }
  }
});

// ── A2-1d: recombination slider disabled in Mono mode ─────────────────────

// (Tested via bench UI; model-level: recombFreq doesn't affect mono punnett)
test('mono mode: changing recombFreq does not affect punnett cells', () => {
  const m = new MendelModel();
  m.crossType = 'mono';
  m.parentA = 'Aa'; m.parentB = 'Aa';
  m.recombFreq = 0.0;
  const pq1 = m.punnettSquare();
  m.recombFreq = 0.5;
  const pq2 = m.punnettSquare();
  assert.deepStrictEqual(pq1.cells, pq2.cells, 'mono cells must not depend on recombFreq');
});

// ── A2-1e: chi² + litter size ──────────────────────────────────────────────

test('simulateLitter: after cross, chi2 >= 0 and counts sum to litterSize', () => {
  const m = new MendelModel();
  m.crossType = 'mono';
  m.dominance = 'complete';
  m.parentA = 'Aa'; m.parentB = 'Aa';
  m.litterSize = 100;
  const offspring = m.simulateLitter();
  assert.strictEqual(offspring.length, 100, `litter size must equal litterSize`);
  const pq = m.punnettSquare();
  const cats = pq.phenotypeRatios.map(r => r.label);
  const counts = cats.map(() => 0);
  offspring.forEach(o => { const idx = cats.indexOf(o.phenotype); if (idx >= 0) counts[idx]++; });
  const total = counts.reduce((a, b) => a + b, 0);
  assert.strictEqual(total, 100, `observed counts must sum to litterSize`);
  const expected = pq.phenotypeRatios.map(r => r.p);
  const { stat } = m.chiSquare(counts, expected);
  assert.ok(stat >= 0, `chi2 must be >= 0, got ${stat}`);
});

test("Mendel's peas 315:108:101:32 vs 9:3:3:1 — p-value > 0.05 (data fits)", () => {
  const m = new MendelModel();
  const observed = [315, 108, 101, 32];
  const total = 556;
  const expected = [9/16, 3/16, 3/16, 1/16]; // proportions
  const { pValue } = m.chiSquare(observed, expected);
  assert.ok(pValue > 0.05, `p = ${pValue}, expected > 0.05`);
});

// ── A2-1 seeded RNG ────────────────────────────────────────────────────────

test('simulateLitter counts sum to litter size', () => {
  const m = new MendelModel({ seed: 42 });
  m.crossType = 'mono';
  m.dominance = 'complete';
  m.parentA = 'Aa';
  m.parentB = 'Aa';
  m.litterSize = 200;
  const offspring = m.simulateLitter();
  assert.strictEqual(offspring.length, 200, `length = ${offspring.length}, expected 200`);
});

test('simulateLitter chi² within chi-square q(df=1, p=0.999) for 3:1 ratio (seed=42, n=1000)', () => {
  // 3:1 ratio: expected p_dom = 0.75. n=1000.
  // chi-square quantile q(df=1, p=0.999) = 10.83; P(chi²>10.83 | null) = 0.001
  // q(chi²(1), 0.999) = 10.83 — standard chi-square table, unverified from primary source.
  const CHI2_Q999_DF1 = 10.83;
  const m = new MendelModel({ seed: 42 });
  m.crossType = 'mono';
  m.dominance = 'complete';
  m.parentA = 'Aa';
  m.parentB = 'Aa';
  m.litterSize = 1000;
  const offspring = m.simulateLitter();
  // Count dominants and recessives
  const dominant = offspring.filter(o => o.phenotype.includes('_') || o.phenotype.includes('A')).length;
  const recessive = offspring.length - dominant;
  const n = offspring.length;
  const expDom = n * 0.75;
  const expRec = n * 0.25;
  const chi2 = (dominant - expDom) ** 2 / expDom + (recessive - expRec) ** 2 / expRec;
  assert.ok(chi2 < CHI2_Q999_DF1,
    `chi² = ${chi2.toFixed(4)}, threshold = ${CHI2_Q999_DF1} (99.9th percentile, df=1)`);
});

test('simulateLitter same seed → same result', () => {
  // Same seed must produce identical offspring sequence
  const m1 = new MendelModel({ seed: 123 });
  m1.crossType = 'mono';
  m1.dominance = 'complete';
  m1.parentA = 'Aa';
  m1.parentB = 'Aa';
  m1.litterSize = 50;

  const m2 = new MendelModel({ seed: 123 });
  m2.crossType = 'mono';
  m2.dominance = 'complete';
  m2.parentA = 'Aa';
  m2.parentB = 'Aa';
  m2.litterSize = 50;

  const r1 = m1.simulateLitter().map(o => o.genotype);
  const r2 = m2.simulateLitter().map(o => o.genotype);
  assert.deepStrictEqual(r1, r2, 'same seed must give identical results');
});

// ── A3-1: Aa fill colour distinct across Complete / Incomplete / Codominance ──
// Design spec (not a literature formula): each dominance mode must give a
// visually distinct colour for the heterozygote Aa cell.

test('Aa phenotype colour distinct across all three dominance modes', () => {
  // The colour mapping is determined by phenotype labels, which differ by mode.
  // Complete: Aa → 'A_' (same as AA)
  // Incomplete: Aa → 'intermediate'
  // Codominance: Aa → 'both expressed'
  // We test that the MendelView._phenoColorMap produces distinct colours.
  // Since MendelView is a canvas class and we can't easily instantiate it in Node,
  // we test via the explicit colour map used in the view.
  const explicit = {
    'A_':             '#3498db',
    'AA':             '#3498db',
    'aa':             '#e74c3c',
    'intermediate':   '#9b59b6',
    'both expressed': '#f39c12',
  };

  const m = new MendelModel();
  m.crossType = 'mono'; m.parentA = 'Aa'; m.parentB = 'Aa';

  m.dominance = 'complete';
  const phComplete = m.phenotype('Aa');    // 'A_'
  m.dominance = 'incomplete';
  const phIncomplete = m.phenotype('Aa');  // 'intermediate'
  m.dominance = 'codominance';
  const phCodominance = m.phenotype('Aa'); // 'both expressed'

  const colorComplete    = explicit[phComplete];
  const colorIncomplete  = explicit[phIncomplete];
  const colorCodominance = explicit[phCodominance];

  assert.ok(colorComplete, `no colour for '${phComplete}'`);
  assert.ok(colorIncomplete, `no colour for '${phIncomplete}'`);
  assert.ok(colorCodominance, `no colour for '${phCodominance}'`);

  // All three must be distinct
  assert.notStrictEqual(colorComplete, colorIncomplete,
    `Complete (${colorComplete}) must differ from Incomplete (${colorIncomplete})`);
  assert.notStrictEqual(colorIncomplete, colorCodominance,
    `Incomplete (${colorIncomplete}) must differ from Codominance (${colorCodominance})`);
  assert.notStrictEqual(colorCodominance, colorComplete,
    `Codominance (${colorCodominance}) must differ from Complete (${colorComplete})`);
});

test('simulateLitter different seeds → different results (with high probability)', () => {
  // Different seeds should give different sequences (with overwhelming probability)
  const m1 = new MendelModel({ seed: 1 });
  m1.crossType = 'mono'; m1.dominance = 'complete';
  m1.parentA = 'Aa'; m1.parentB = 'Aa'; m1.litterSize = 100;

  const m2 = new MendelModel({ seed: 999 });
  m2.crossType = 'mono'; m2.dominance = 'complete';
  m2.parentA = 'Aa'; m2.parentB = 'Aa'; m2.litterSize = 100;

  const r1 = m1.simulateLitter().map(o => o.genotype).join('');
  const r2 = m2.simulateLitter().map(o => o.genotype).join('');
  assert.notStrictEqual(r1, r2, 'different seeds should give different results');
});
