// Strona /magazyn-energii-poznan-wielkopolska: wszystkie jej liczby w jednym miejscu.
// Spójność liczb z tekstem pilnuje wielkopolska.test.mjs (node --test src/config/wielkopolska.test.mjs).

// Pojemność magazynu w ofertach dla domów w województwie wielkopolskim. Jeden dom liczymy raz, według ostatniej oferty.
// Tylko sumy: bez danych klientów, miejscowości i cen. To oferty, nie montaże, i tak o nich piszemy.
export const OFERTY = {
  okres: 'od 10 maja do 18 grudnia 2026',
  domy: 77,
  pojemnosci: [
    { nazwa: '10', domy: 8 },
    { nazwa: '15', domy: 32 },
    { nazwa: '20', domy: 16 },
    { nazwa: '27-30', domy: 20 },
    { nazwa: '45', domy: 1 },
  ],
  najczestsza: '15',
  samMagazyn: { domy: 33, medianaKWh: 20 },
  zPanelami: { domy: 44, medianaKWh: 15, panele: 'ok. 5 kWp' }, // mediana 5,2 kWp
  medianaPolskaKWh: 20, // w obu grupach
} as const;

// Global Solar Atlas 2.0 (Bank Światowy, dane Solargis, CC BY 4.0), warstwa PVOUT, odczyt 29.12.2026.
// kWh z 1 kWp w miesiącu, panele krzemowe na południe pod najlepszym kątem (37-38 stopni), bez cienia.
// mapa: położenie w układzie data/mapa-pl.json.
export const SLONCE = {
  mocKWp: 5,
  miasta: [
    { nazwa: 'Poznań', rok: 1081.8, miesiace: [37.2, 56.8, 96.1, 124.7, 138.9, 132.6, 131.8, 126.1, 100.6, 70.6, 36.9, 29.4], mapa: [167.7, 236.5] },
    { nazwa: 'Leszno', rok: 1106.1, miesiace: [39.9, 60.3, 97.7, 125.1, 138.6, 132.2, 132.4, 128.7, 102.9, 74.2, 41.0, 33.0], mapa: [146.8, 291.6] },
    { nazwa: 'Piła', rok: 1046.0, miesiace: [32.8, 54.0, 94.9, 123.2, 136.9, 131.2, 128.7, 122.5, 98.0, 67.0, 32.2, 24.8], mapa: [156.6, 164.1] },
  ],
};

export const MIESIACE = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const DNI = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** Średnia produkcja w ciągu dnia (kWh) w kolejnych miesiącach, dla mocy SLONCE.mocKWp. */
export const dziennie = (miesiace: number[]) => miesiace.map((kwh, i) => (kwh * SLONCE.mocKWp) / DNI[i]);

/** Produkcja w roku (kWh), zaokrąglona do 10 kWh. */
export const rocznie = (rok: number) => Math.round((rok * SLONCE.mocKWp) / 10) * 10;

// Obszary działania: taryfa Energa-Operator (oddział w Kaliszu) i dokumenty Enea Operator.
export const OPERATORZY = [
  { nazwa: 'Enea Operator', miasta: 'Poznań, Leszno, Piła, Gniezno' },
  { nazwa: 'Energa-Operator', miasta: 'Kalisz, Konin, Ostrów Wielkopolski, Koło, Słupca, Turek' },
];

// Prawo energetyczne, art. 7: ust. 8 pkt 3 lit. b (bez opłaty), 8d4 (licznik na koszt operatora),
// 8d5 i 8d12 w brzmieniu od 1.12.2026 (moc magazynu w zgłoszeniu, reguła 2,2), 8d7 (30 dni).
export const ZGLOSZENIE = { dniNaPrzylaczenie: 30, mocMagazynuOd: '2026-12-01', krotnoscMocy: 2.2 };

// Enea Operator, stan na koniec czerwca 2026 (Gramwzielone.pl, 19.08.2026).
export const ENEA_Z_MAGAZYNEM = { procent: 9, stan: 'koniec czerwca 2026' };

export const ZRODLA = [
  { nazwa: 'Prawo energetyczne, tekst jednolity (Dz.U. 2026 poz. 43)', url: 'https://eli.gov.pl/eli/DU/2026/43/ogl' },
  { nazwa: 'Zmiana od 1 grudnia 2026 (Dz.U. 2026 poz. 1347)', url: 'https://eli.gov.pl/eli/DU/2026/1347' },
  { nazwa: 'Pytania i odpowiedzi programu PME2 (NFOŚiGW)', url: 'https://przydomowemagazyny.gov.pl/faq/faq-dla-pme-czesc-2-z-fm/' },
  { nazwa: 'Global Solar Atlas 2.0, Bank Światowy, dane Solargis (CC BY 4.0), średnie dzienne policzyliśmy sami', url: 'https://globalsolaratlas.info/' },
  { nazwa: 'Dane Enea Operator o magazynach (Gramwzielone.pl)', url: 'https://www.gramwzielone.pl/magazynowanie-energii/20372935/w-sieci-enei-przybylo-magazynow-energii-jest-pierwsza-umowa-na-dodatkowy-punkt-poboru-energii' },
];
export const SPRAWDZONO = '2026-12-29';

/** 5410 -> "5 410" (twarda spacja), 22.4 -> "22,4" */
export const liczbaPL = (n: number, miejsca = 0) =>
  n.toFixed(miejsca).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
