// Dane firmy w jednym miejscu: stopka, schema.org, polityka, strona /co-dalej.
export const FIRMA = {
  marka: 'DoradcyPV',
  markaInaczej: 'Doradcy PV', // tak bywa wpisywana w wyszukiwarkę
  nazwaPrawna: 'HONESTO Kinga Różańska',
  nip: '782-237-85-73',
  email: 'kontakt@doradcypv.pl',
  telefon: '+48600134678',
  telefonCzytelny: '600 134 678',
  url: 'https://doradcypv.pl',
  baza: 'Wielkopolska, okolice Kalisza',
  facebook: 'https://www.facebook.com/doradcypv',
  instagram: 'https://www.instagram.com/doradcypv/',
} as const;

// Województwa jak w kampanii (decyzja CEO 20.12.2026). Kody ISO do mapy, strona = podstrona regionu.
export const WOJEWODZTWA: readonly { kod: string; nazwa: string; strona?: string }[] = [
  { kod: 'PL-ZP', nazwa: 'zachodniopomorskie' },
  { kod: 'PL-PM', nazwa: 'pomorskie' },
  { kod: 'PL-KP', nazwa: 'kujawsko-pomorskie' },
  { kod: 'PL-WP', nazwa: 'wielkopolskie', strona: '/magazyn-energii-poznan-wielkopolska' },
  { kod: 'PL-DS', nazwa: 'dolnośląskie' },
  { kod: 'PL-LD', nazwa: 'łódzkie' },
  { kod: 'PL-MZ', nazwa: 'mazowieckie' },
];

// Obietnica czasu oddzwonienia potwierdzona przez Rafała 20.12.2026 ("do utrzymania").
export const ODDZWONIENIE_H = 2;

// Dni bez oddzwaniania (święta ustawowe + dni bez dyżuru wg Rafała), do komunikatu o oddzwonieniu.
// 21-23.12.2026: przed świętami oddzwaniamy dopiero od 28.12 (Rafał 20.12, tak samo podziękowanie w formularzu C).
export const DNI_WOLNE = [
  '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-31',
  '2027-01-01', '2027-01-06', '2027-03-28', '2027-03-29', '2027-05-01', '2027-05-03',
  '2027-05-16', '2027-05-27', '2027-08-15', '2027-11-01', '2027-11-11',
  '2027-12-24', '2027-12-25', '2027-12-26',
];
