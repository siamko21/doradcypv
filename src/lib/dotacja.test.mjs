// Test zasad PME2 w policzDotacje. Uruchom: node src/lib/dotacja.test.mjs
// Przypadki z zasad sprawdzonych 2026-12-20 na przydomowemagazyny.gov.pl.
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const wyjscie = join(tmpdir(), `dotacja-test-${process.pid}.mjs`);
await build({
  entryPoints: [fileURLToPath(new URL('./dotacja.ts', import.meta.url))],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: wyjscie,
  logLevel: 'silent',
});
const { policzDotacje } = await import(pathToFileURL(wyjscie).href);

const baza = { netMetering: false, sprzetUE: false, cenaMagazynu: null };
const przypadki = [
  ['5 kWp + 10 kWh, bez ceny', { ...baza, mocKWp: 5, pojemnoscKWh: 10 }, { warunekSpelniony: true, razem: 8000 }],
  ['8 kWp + 15 kWh: za mały magazyn', { ...baza, mocKWp: 8, pojemnoscKWh: 15 }, { warunekSpelniony: false, brakujeKWh: 1, razem: 0 }],
  ['8 kWp + 16 kWh + UE', { ...baza, mocKWp: 8, pojemnoscKWh: 16, sprzetUE: true }, { dotacjaMagazyn: 12800, premiaUE: 2000, razem: 14800 }],
  ['10 kWp + 20 kWh + UE = maksimum 18 000', { ...baza, mocKWp: 10, pojemnoscKWh: 20, sprzetUE: true }, { razem: 18000 }],
  ['30 kWh nie daje więcej niż 16 000', { ...baza, mocKWp: 10, pojemnoscKWh: 30 }, { dotacjaMagazyn: 16000 }],
  ['net-metering: limit 8 000', { ...baza, mocKWp: 10, pojemnoscKWh: 20, netMetering: true, sprzetUE: true }, { dotacjaMagazyn: 8000, razem: 10000 }],
  ['limit 30% ceny', { ...baza, mocKWp: 5, pojemnoscKWh: 10, cenaMagazynu: 20000 }, { dotacjaMagazyn: 6000, zadzialal30: true }],
  ['premia mieści się w 50%', { ...baza, mocKWp: 5, pojemnoscKWh: 10, sprzetUE: true, cenaMagazynu: 20000 }, { razem: 8000, zadzialal50: false }],
  ['premia ucięta do 50% ceny', { ...baza, mocKWp: 5, pojemnoscKWh: 10, sprzetUE: true, cenaMagazynu: 5000 }, { dotacjaMagazyn: 1500, premiaUE: 1000, zadzialal50: true }],
  ['cena ponad 3 000 zł/kWh', { ...baza, mocKWp: 3, pojemnoscKWh: 10, cenaMagazynu: 35000 }, { ponadLimitCeny: true }],
  ['minimum 10 kWh przy małym PV', { ...baza, mocKWp: 4.6, pojemnoscKWh: 9.5 }, { minimumKWh: 10, warunekSpelniony: false }],
  ['ułamkowe kWp bez błędu zaokrągleń', { ...baza, mocKWp: 7.15, pojemnoscKWh: 14.3 }, { minimumKWh: 14.3, warunekSpelniony: true }],
];

let ok = 0;
for (const [nazwa, wejscie, oczekiwane] of przypadki) {
  const wynik = policzDotacje(wejscie);
  for (const [klucz, wartosc] of Object.entries(oczekiwane)) {
    assert.equal(wynik[klucz], wartosc, `${nazwa}: ${klucz} = ${wynik[klucz]}, oczekiwane ${wartosc}`);
  }
  ok++;
}
console.log(`dotacja: ${ok}/${przypadki.length} przypadków OK`);
