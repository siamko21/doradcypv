// Jedno źródło prawdy o programie PME2 dla całej strony. Zmiana zasad = zmiana wartości tutaj.
//
// Sprawdzone 2026-12-20 na przydomowemagazyny.gov.pl (strona główna, /o-programie/,
// /jak-uzyskac-dofinansowanie/, FAQ dla PME część 2). Przed każdą zmianą treści o dotacji
// sprawdź ponownie u źródła, nie z pamięci.
//
// W komunikacji DoradcyPV maksimum to 18 000 zł (16 000 zł na magazyn przy net-billingu
// + 2 000 zł za sprzęt z UE). 19 000 zł na PPE wychodzi tylko z magazynem ciepła,
// którego DoradcyPV nie montuje.
export const PME2 = {
  nazwa: 'Przydomowe Magazyny Energii (część 2)',
  status: 'nabor trwa' as 'przed naborem' | 'nabor trwa' | 'zamkniety',
  naborOd: '2026-10-20',
  naborDo: '2027-10-01',
  budzet: 1_000_000_000,
  // Strona główna programu, "Stan na 16.12.2026 r."
  wykorzystanie: { stanNa: '2026-12-16', wnioski: 11_262, kwotaMlnZl: 117, procentBudzetu: 11.71 },

  procentKosztow: 0.3, // do 30% kosztów kwalifikowanych magazynu
  stawkaZaKWh: 800, // nie więcej niż 800 zł za 1 kWh pojemności
  limitNetBilling: 16_000,
  limitNetMetering: 8_000,
  premiaUE: 2_000, // falownik hybrydowy ALBO magazyn wyprodukowany w UE, przyznawana raz
  limitDotacjaPlusPremia: 0.5, // dotacja do magazynu + premia <= 50% kosztów kwalifikowanych magazynu (FAQ 22)
  maxMagazynEnergii: 18_000, // to komunikujemy: 16 000 + 2 000
  maxNaPPE: 19_000, // z magazynem ciepła (do 1 000 zł), którego nie montujemy

  minPojemnoscKWh: 10,
  kWhNaKWp: 2, // pojemność magazynu min. 2x moc PV, "nie może być nawet minimalnie mniejsza"
  maxCenaZaKWh: 3_000, // brutto, bez falownika i EMS

  kosztyOd: '2025-11-01',
  ocenaDniRoboczych: 120,
  umowaDniRoboczych: 10,
  wyplataDniRoboczych: 20,

  zrodloUrl: 'https://przydomowemagazyny.gov.pl/',
  sprawdzono: '2026-12-20',
} as const;

// Zawsze z separatorem tysięcy (8 000 zł, nie 8000 zł), tak jak w reklamach. Twarde spacje: kwota się nie łamie.
export const zl = (n: number) =>
  `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}\u00A0zł`;

export const dataPL = (iso: string) =>
  new Date(iso).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
