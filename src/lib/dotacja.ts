import { PME2 } from '../config/dotacje';

// Szacunek dotacji PME2 do magazynu energii. Czysta funkcja: ta sama logika w kalkulatorze
// na stronie głównej i na podstronie o dotacji, testowana w dotacja.test.mjs.
export type WejscieDotacji = {
  mocKWp: number;
  pojemnoscKWh: number;
  netMetering: boolean; // stary system opustów: limit 8 000 zł zamiast 16 000 zł
  sprzetUE: boolean; // magazyn albo falownik hybrydowy wyprodukowany w UE
  cenaMagazynu?: number | null; // magazyn z montażem, brutto, bez falownika i EMS
};

export type WynikDotacji = {
  minimumKWh: number;
  warunekSpelniony: boolean;
  brakujeKWh: number;
  dotacjaMagazyn: number;
  premiaUE: number;
  razem: number;
  maksimumBezCeny: number; // ile przy tej pojemności, gdy cena jest wystarczająco wysoka
  zadzialal30: boolean;
  zadzialal50: boolean;
  cenaZaKWh: number | null;
  ponadLimitCeny: boolean;
};

const zaokr = (n: number) => Math.round(n * 100) / 100;

export function policzDotacje(w: WejscieDotacji): WynikDotacji {
  const minimumKWh = zaokr(Math.max(PME2.minPojemnoscKWh, w.mocKWp * PME2.kWhNaKWp));
  const warunekSpelniony = zaokr(w.pojemnoscKWh) >= minimumKWh;
  const limit = w.netMetering ? PME2.limitNetMetering : PME2.limitNetBilling;
  const cena = w.cenaMagazynu && w.cenaMagazynu > 0 ? w.cenaMagazynu : null;

  const zaKWh = Math.min(w.pojemnoscKWh * PME2.stawkaZaKWh, limit);
  const premiaMax = w.sprzetUE ? PME2.premiaUE : 0;
  const maksimumBezCeny = warunekSpelniony ? zaKWh + premiaMax : 0;

  let dotacjaMagazyn = warunekSpelniony ? zaKWh : 0;
  let zadzialal30 = false;
  if (warunekSpelniony && cena !== null && cena * PME2.procentKosztow < dotacjaMagazyn) {
    dotacjaMagazyn = cena * PME2.procentKosztow;
    zadzialal30 = true;
  }

  let premiaUE = warunekSpelniony ? premiaMax : 0;
  let zadzialal50 = false;
  if (premiaUE > 0 && cena !== null) {
    const wolne = Math.max(0, cena * PME2.limitDotacjaPlusPremia - dotacjaMagazyn);
    if (wolne < premiaUE) {
      premiaUE = wolne;
      zadzialal50 = true;
    }
  }

  const cenaZaKWh = cena !== null && w.pojemnoscKWh > 0 ? cena / w.pojemnoscKWh : null;

  return {
    minimumKWh,
    warunekSpelniony,
    brakujeKWh: warunekSpelniony ? 0 : zaokr(minimumKWh - w.pojemnoscKWh),
    dotacjaMagazyn: Math.round(dotacjaMagazyn),
    premiaUE: Math.round(premiaUE),
    razem: Math.round(dotacjaMagazyn + premiaUE),
    maksimumBezCeny: Math.round(maksimumBezCeny),
    zadzialal30,
    zadzialal50,
    cenaZaKWh,
    ponadLimitCeny: cenaZaKWh !== null && cenaZaKWh > PME2.maxCenaZaKWh,
  };
}
