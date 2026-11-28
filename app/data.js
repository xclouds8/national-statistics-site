// NusaStat — Statistik Indonesia. One job: every figure the site shows,
// each with its source and year. All figures are official BPS (Statistics
// Indonesia) releases unless noted otherwise. Values are the latest
// available at build time (2025); the year filter only switches
// between years the data actually has.
export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  dataYear: '2025',
  note: 'Angka resmi Badan Pusat Statistik (BPS) kecuali disebutkan lain.',
};

export const KPIS = [
  {
    id: 'penduduk', label: 'Penduduk', value: '284,4', unit: 'juta jiwa',
    delta: '▲ +1,01% vs 2024', tone: 'neutral',
    note: 'Hasil proyeksi penduduk pertengahan tahun 2025',
    source: 'BPS, Proyeksi Penduduk 2025', route: '#/penduduk',
  },
  {
    id: 'pdb', label: 'PDB nominal', value: '23.821', unit: 'Rp triliun',
    delta: '▲ +7,60% vs 2024 (nominal)', tone: 'good',
    note: 'PDB atas dasar harga berlaku, 2025',
    source: 'BPS, PDB 2025', route: '#/ekonomi',
  },
  {
    id: 'inflasi', label: 'Inflasi', value: '2,92', unit: '% (yoy)',
    delta: '▲ naik dari 1,57% (2024)', tone: 'neutral',
    note: 'Inflasi tahun kalender 2025',
    source: 'BPS, Inflasi 2025', route: '#/ekonomi',
  },
  {
    id: 'tpt', label: 'Pengangguran terbuka', value: '4,85', unit: '%',
    delta: '▼ turun dari 4,91% (Agu 2024)', tone: 'good',
    note: 'Tingkat Pengangguran Terbuka, Agustus 2025',
    source: 'BPS, Sakernas Agustus 2025', route: '#/tenaga-kerja',
  },
  {
    id: 'kemiskinan', label: 'Kemiskinan', value: '8,25', unit: '%',
    delta: '▼ turun dari 8,47% (Mar 2025)', tone: 'good',
    note: '23,36 juta penduduk miskin, September 2025',
    source: 'BPS, Kemiskinan September 2025', route: '#/sosial',
  },
  {
    id: 'ipm', label: 'Indeks Pembangunan Manusia', value: '75,90', unit: 'poin',
    delta: '▲ +0,88 poin vs 2024', tone: 'good',
    note: 'IPM 2025 — kategori tinggi',
    source: 'BPS, IPM 2025', route: '#/sosial',
  },
];

// 6-year series, 2020-2025. Used by the year filter and the charts.
export const SERIES = {
  penduduk: {
    label: 'Penduduk (juta jiwa)', source: 'BPS, Proyeksi Penduduk',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [270.2, 272.7, 275.8, 278.7, 281.6, 284.4],
    changeLabels: true,
  },
  pdbTumbuh: {
    label: 'Pertumbuhan PDB (% yoy)', source: 'BPS, PDB',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [-2.07, 3.7, 5.31, 5.05, 5.03, 5.11],
    decimals: 2,
  },
  inflasi: {
    label: 'Inflasi tahun kalender (% yoy)', source: 'BPS, Inflasi',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [1.68, 1.87, 5.51, 2.61, 1.57, 2.92],
    decimals: 2,
  },
  tpt: {
    label: 'Pengangguran terbuka, Agustus (%)', source: 'BPS, Sakernas',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [7.07, 6.49, 5.86, 5.32, 4.91, 4.85],
    decimals: 2,
  },
  kemiskinan: {
    label: 'Kemiskinan, September/Maret (%)', source: 'BPS, Kemiskinan',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [10.19, 9.71, 9.57, 9.36, 8.57, 8.25],
    decimals: 2,
  },
  ekspor: {
    label: 'Ekspor (miliar USD)', source: 'BPS, Statistik Perdagangan',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [163.19, 231.61, 291.9, 258.82, 266.53, 282.91],
    decimals: 2,
  },
  impor: {
    label: 'Impor (miliar USD)', source: 'BPS, Statistik Perdagangan',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [141.57, 196.19, 237.52, 221.89, 235.2, 241.86],
    decimals: 2,
  },
  // Dihitung dari ekspor minus impor (seri terverifikasi di atas).
  neraca: {
    label: 'Neraca perdagangan (miliar USD)', source: 'BPS, Statistik Perdagangan (dihitung)',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [21.62, 35.42, 54.38, 36.93, 31.33, 41.05],
    decimals: 2,
  },
  // IPM 2023 = 75,02 − 0,63 (delta vs 2023, BPS IPM 2024) — aritmetika dari angka terverifikasi.
  ipm: {
    label: 'IPM (poin)', source: 'BPS, IPM',
    years: [2023, 2024, 2025],
    values: [74.39, 75.02, 75.90],
    decimals: 2,
  },
};

export const PROVINSI = [
  { name: 'Jawa Barat', value: 50.3 },
  { name: 'Jawa Timur', value: 41.8 },
  { name: 'Jawa Tengah', value: 37.9 },
  { name: 'Sumatera Utara', value: 15.6 },
  { name: 'Banten', value: 12.4 },
];

export const USIA = [
  { label: '0–14 tahun', value: 24.5, color: '#0e5e46' },
  { label: '15–64 tahun', value: 68.5, color: '#d97706' },
  { label: '65+ tahun', value: 7.0, color: '#64748b' },
];

export const SEKTOR_PDB = [
  { label: 'Industri pengolahan', value: 19.0 },
  { label: 'Perdagangan', value: 13.0 },
  { label: 'Pertanian, kehutanan, perikanan', value: 12.6 },
  { label: 'Konstruksi', value: 9.9 },
  { label: 'Pertambangan', value: 9.3 },
  { label: 'Lainnya', value: 36.2 },
];

export const KOMODITAS_EKSPOR = [
  { name: 'Batu bara', value: 44.9, note: 'HS 27 — bahan bakar mineral' },
  { name: 'Minyak kelapa sawit (CPO)', value: 24.3, note: 'HS 15 — lemak & minyak nabati' },
  { name: 'Besi dan baja', value: 24.1, note: 'HS 72 — besi dan baja' },
  { name: 'Gas alam', value: 9.1, note: 'HS 27 — gas alam cair (LNG)' },
  { name: 'Karet dan barang dari karet', value: 6.4, note: 'HS 40' },
];

export const SOSIAL = [
  { label: 'Indeks Pembangunan Manusia (IPM)', value: '75,90', year: 2025, source: 'BPS, IPM 2025' },
  { label: 'Umur harapan hidup', value: '74,47 tahun', year: 2025, source: 'BPS, IPM 2025' },
  { label: 'Rata-rata lama sekolah', value: '9,07 tahun', year: 2025, source: 'BPS, IPM 2025' },
  { label: 'Harapan lama sekolah', value: '13,30 tahun', year: 2025, source: 'BPS, IPM 2025' },
  { label: 'Rasio gini', value: '0,363', year: 2025, source: 'BPS, Gini September 2025' },
  { label: 'Penduduk miskin', value: '23,36 juta jiwa (8,25%)', year: 2025, source: 'BPS, Kemiskinan September 2025' },
  { label: 'Penduduk perkotaan', value: '58,6% dari total', year: 2024, source: 'BPS, Proyeksi Penduduk 2024' },
  { label: 'Kepadatan penduduk', value: '150 jiwa/km²', year: 2025, source: 'BPS, dihitung dari luas daratan 1,9 juta km²' },
];

export const TENAGA_KERJA = [
  { label: 'Angkatan kerja', value: '154,00 juta orang', year: 2025, source: 'BPS, Sakernas Agustus 2025' },
  { label: 'Penduduk bekerja', value: '146,54 juta orang', year: 2025, source: 'BPS, Sakernas Agustus 2025' },
  { label: 'Pengangguran', value: '7,46 juta orang', year: 2025, source: 'BPS, Sakernas Agustus 2025' },
  { label: 'Pengangguran terbuka (TPT)', value: '4,85%', year: 2025, source: 'BPS, Sakernas Agustus 2025' },
  { label: 'Penduduk usia kerja', value: '218,17 juta orang', year: 2025, source: 'BPS, Sakernas Agustus 2025' },
];

export const UPDATES = [
  { date: 'Feb 2026', text: 'BPS merilis pertumbuhan ekonomi 2025: 5,11%; PDB nominal Rp23.821,1 triliun; PDB per kapita US$5.083,4.', route: '#/ekonomi' },
  { date: 'Feb 2026', text: 'Kemiskinan September 2025: 8,25% (23,36 juta jiwa) — turun dari 8,47% (Mar 2025), terendah sepanjang sejarah pencatatan.', route: '#/sosial' },
  { date: 'Nov 2025', text: 'Pengangguran terbuka Agustus 2025 sebesar 4,85% — turun dari 4,91% (Agu 2024).', route: '#/tenaga-kerja' },
  { date: 'Nov 2025', text: 'IPM 2025 mencapai 75,90 — naik 0,88 poin dari 2024; umur harapan hidup 74,47 tahun.', route: '#/sosial' },
  { date: 'Feb 2026', text: 'Ekspor 2025 mencapai rekor US$282,91 miliar; neraca perdagangan surplus US$41,05 miliar — naik dari US$31,33 miliar (2024).', route: '#/perdagangan' },
];

// Search index: every indicator the site covers, with its page.
export const SEARCH_INDEX = [
  ...KPIS.map((k) => ({ label: k.label, detail: `${k.value} ${k.unit} — ${k.source}`, route: k.route })),
  { label: 'Pertumbuhan PDB 2025', detail: '5,11% (yoy) — BPS, PDB 2025', route: '#/ekonomi' },
  { label: 'PDB per kapita 2025', detail: 'Rp83,7 juta (US$5.083,4) — BPS, PDB 2025', route: '#/ekonomi' },
  { label: 'Ekspor 2025', detail: 'US$282,91 miliar — BPS, Statistik Perdagangan', route: '#/perdagangan' },
  { label: 'Impor 2025', detail: 'US$241,86 miliar — BPS, Statistik Perdagangan', route: '#/perdagangan' },
  { label: 'Neraca perdagangan 2025', detail: 'Surplus US$41,05 miliar — BPS', route: '#/perdagangan' },
  { label: 'Batu bara (ekspor terbesar)', detail: 'US$44,9 miliar — BPS, 2024', route: '#/perdagangan' },
  { label: 'Penduduk Jawa Barat', detail: '50,3 juta jiwa — BPS, Proyeksi 2024', route: '#/penduduk' },
  { label: 'Penduduk perkotaan', detail: '58,6% dari total — BPS, 2024', route: '#/penduduk' },
  { label: 'Rasio gini', detail: '0,363 — BPS, September 2025', route: '#/sosial' },
  { label: 'Umur harapan hidup', detail: '74,47 tahun — BPS, IPM 2025', route: '#/sosial' },
  { label: 'Angkatan kerja', detail: '154,00 juta orang — BPS, Sakernas Agustus 2025', route: '#/tenaga-kerja' },
  { label: 'Pekerja informal', detail: '58,85% dari yang bekerja — BPS, 2024', route: '#/tenaga-kerja' },
];
