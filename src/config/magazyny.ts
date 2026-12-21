// Magazyny z oferty DoradcyPV (cennik kalkulatora ofertowego, mvp/kalkulator/src/lib/cennik.ts).
// Parametry WYŁĄCZNIE z kart katalogowych producentów (mvp/karty produktów/), sprawdzone 20.12.2026.
// Nie dopisywać "produkcja UE" ani cen bez potwierdzenia.
import heckman from '../assets/magazyny/heckman-eco-bss.webp';
import sigen from '../assets/magazyny/sigenstor-bat.webp';
import hoymiles from '../assets/magazyny/hoymiles-lb-15d-g3.webp';
import sluxer from '../assets/magazyny/sluxer-home.webp';
import felicityFlb from '../assets/magazyny/felicity-flb48314.webp';
import genix from '../assets/magazyny/genixgreen-es-box12f-max-plus.webp';
import felicityFla from '../assets/magazyny/felicity-fla48460.webp';

export type Magazyn = {
  marka: string;
  model: string;
  zdjecie: ImageMetadata;
  // pojemności dostępne w ofercie (pojedynczo i w zestawach), kWh
  pojemnosci: string[];
  cechy: string[];
};

export const MAGAZYNY: Magazyn[] = [
  {
    marka: 'Heckman',
    model: 'ECO BSS L10 · L15 · STORE L20',
    zdjecie: heckman,
    pojemnosci: ['10', '15', '20', '30', '45', '60'],
    cechy: ['Ogniwa LFP', 'Ponad 6000 cykli', 'Gwarancja 10 lat', 'Serwis w Polsce'],
  },
  {
    marka: 'Sigenergy',
    model: 'SigenStor BAT 6.0 · 8.0 · 10.0 · 12.0',
    zdjecie: sigen,
    pojemnosci: ['12', '15,06', '18,08', '24', '27,12'],
    cechy: ['Ogniwa LFP', 'Do 10 000 cykli', 'Obudowa IP66', 'Moduły łączone w stos'],
  },
  {
    marka: 'Hoymiles',
    model: 'LB-15D-G3',
    zdjecie: hoymiles,
    pojemnosci: ['15', '30', '45'],
    cechy: ['Ogniwa LFP', '8000 cykli', 'Obudowa IP65', 'Na ścianę albo podłogę'],
  },
  {
    marka: 'Sluxer',
    model: 'Home 15 · Home 30',
    zdjecie: sluxer,
    pojemnosci: ['15', '30', '45'],
    cechy: ['Ogniwa LiFePO4', 'Co najmniej 8000 cykli', 'Zabezpieczenia BMS', 'Łączenie równoległe'],
  },
  {
    marka: 'Felicity Solar',
    model: 'FLB48314TG1',
    zdjecie: felicityFlb,
    pojemnosci: ['16'],
    cechy: ['Ogniwa LiFePO4', 'Co najmniej 8000 cykli', 'Obudowa IP65', 'Gwarancja 10 lat'],
  },
  {
    marka: 'Genixgreen',
    model: 'ES-BOX12F MAX+',
    zdjecie: genix,
    pojemnosci: ['16,08'],
    cechy: ['Ogniwa LFP', 'Co najmniej 10 000 cykli', 'Obudowa IP65', 'Gwarancja 10 lat'],
  },
  {
    marka: 'Felicity Solar',
    model: 'FLA48460TG2-EU',
    zdjecie: felicityFla,
    pojemnosci: ['23,5'],
    cechy: ['Ogniwa LiFePO4', 'Co najmniej 6000 cykli', 'Na podłogę, na kółkach', 'Gwarancja 10 lat'],
  },
];
