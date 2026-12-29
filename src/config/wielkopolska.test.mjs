// Liczby strony Poznań i Wielkopolska muszą się zgadzać z jej tekstem. Uruchom: node --test src/config/wielkopolska.test.mjs
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const wyjscie = join(tmpdir(), `wielkopolska-test-${process.pid}.mjs`);
await build({ entryPoints: [fileURLToPath(new URL('./wielkopolska.ts', import.meta.url))], bundle: true, format: 'esm', platform: 'node', outfile: wyjscie });
const { OFERTY, SLONCE, dziennie, rocznie, liczbaPL } = await import(pathToFileURL(wyjscie).href);

test('oferty: sumy się zgadzają, a wyróżniona pojemność jest najczęstsza', () => {
  assert.equal(OFERTY.pojemnosci.reduce((s, p) => s + p.domy, 0), OFERTY.domy);
  assert.equal(OFERTY.samMagazyn.domy + OFERTY.zPanelami.domy, OFERTY.domy);
  const max = OFERTY.pojemnosci.reduce((a, b) => (b.domy > a.domy ? b : a));
  assert.equal(max.nazwa, OFERTY.najczestsza);
  const procenty = OFERTY.pojemnosci.map((p) => Math.round((p.domy / OFERTY.domy) * 100));
  assert.equal(procenty.reduce((a, b) => a + b, 0), 100);
});

test('słońce: miesiące sumują się do roku', () => {
  for (const m of SLONCE.miasta) {
    assert.equal(m.miesiace.length, 12);
    assert.ok(Math.abs(m.miesiace.reduce((a, b) => a + b, 0) - m.rok) < 0.6, m.nazwa);
  }
});

test('słońce: "od lutego do października ponad 10 kWh", minimum w grudniu, maksimum w maju (Poznań)', () => {
  const d = dziennie(SLONCE.miasta[0].miesiace);
  d.forEach((v, i) => assert.equal(v > 10, i >= 1 && i <= 9, `miesiąc ${i + 1}: ${v}`));
  assert.equal(d.indexOf(Math.min(...d)), 11);
  assert.equal(d.indexOf(Math.max(...d)), 4);
  assert.equal(liczbaPL(d[11], 1), '4,7');
  assert.equal(liczbaPL(d[4], 1), '22,4');
});

test('słońce: Leszno ma więcej niż Poznań, Piła mniej', () => {
  const [poznan, leszno, pila] = SLONCE.miasta.map((m) => rocznie(m.rok));
  assert.ok(leszno > poznan && poznan > pila);
  assert.equal(liczbaPL(poznan), '5\u00A0410');
});
