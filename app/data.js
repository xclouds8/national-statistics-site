// NusaStat — Statistik Indonesia. One job: every figure the site shows,
// each with its source and year. All figures are official BPS (Statistics
// Indonesia) releases unless noted otherwise. Values are the latest
// available at build time (2024, some 2025); the year filter only switches
// between years the data actually has.
export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  note: 'Angka resmi Badan Pusat Statistik (BPS) kecuali disebutkan lain.',
};

export const KPIS = [
  {
    id: 'penduduk', label: 'Penduduk', value: '281,6', unit: 'juta jiwa',
    delta: '▲ +1,04% vs 2023', tone: 'neutral',
    note: 'Hasil proyeksi penduduk pertengahan tahun 2024',
    source: 'BPS, Proyeksi Penduduk 2024', route: '#/penduduk',
  },
  {
    id: 'pdb', label: 'PDB nominal', value: '22.139', unit: 'Rp triliun',
    delta: '▲ +5,03% (tumbuh, 2024)', tone: 'good',
    note: 'PDB atas dasar harga berlaku, 2024',
    source: 'BPS, PDB 2024', route: '#/ekonomi',
  },
  {
    id: 'inflasi', label: 'Inflasi', value: '1,57', unit: '% (yoy)',
    delta: '▼ turun dari 2,61% (2023)', tone: 'neutral',
    note: 'Inflasi tahun kalender 2024',
    source: 'BPS, Inflasi 2024', route: '#/ekonomi',
  },
  {
    id: 'tpt', label: 'Pengangguran terbuka', value: '4,91', unit: '%',
    delta: '▼ turun dari 5,32% (Agu 2023)', tone: 'good',
    note: 'Tingkat Pengangguran Terbuka, Agustus 2024',
    source: 'BPS, Sakernas Agustus 2024', route: '#/tenaga-kerja',
  },
  {
    id: 'kemiskinan', label: 'Kemiskinan', value: '8,57', unit: '%',
    delta: '▼ turun dari 9,03% (Mar 2024)', tone: 'good',
    note: '24,06 juta penduduk miskin, September 2024',
    source: 'BPS, Kemiskinan September 2024', route: '#/sosial',
  },
  {
    id: 'ipm', label: 'Indeks Pembangunan Manusia', value: '75,02', unit: 'poin',
    delta: '▲ +0,63 poin vs 2023', tone: 'good',
    note: 'IPM 2024 — kategori tinggi',
    source: 'BPS, IPM 2024', route: '#/sosial',
  },
];

// 5-year series, 2020-2024. Used by the year filter and the charts.
export const SERIES = {
  penduduk: {
    label: 'Penduduk (juta jiwa)', source: 'BPS, Proyeksi Penduduk',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [270.2, 272.7, 275.8, 278.7, 281.6],
    changeLabels: true,
  },
  pdbTumbuh: {
    label: 'Pertumbuhan PDB (% yoy)', source: 'BPS, PDB',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [-2.07, 3.7, 5.31, 5.05, 5.03],
    decimals: 2,
  },
  inflasi: {
    label: 'Inflasi tahun kalender (% yoy)', source: 'BPS, Inflasi',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [1.68, 1.87, 5.51, 2.61, 1.57],
  },
  tpt: {
    label: 'Pengangguran terbuka, Agustus (%)', source: 'BPS, Sakernas',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [7.07, 6.49, 5.86, 5.32, 4.91],
  },
  kemiskinan: {
    label: 'Kemiskinan, September/Maret (%)', source: 'BPS, Kemiskinan',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [10.19, 9.71, 9.57, 9.36, 8.57],
  },
  ekspor: {
    label: 'Ekspor (miliar USD)', source: 'BPS, Statistik Perdagangan',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [163.19, 231.61, 291.9, 258.82, 264.7],
  },
  impor: {
    label: 'Impor (miliar USD)', source: 'BPS, Statistik Perdagangan',
    years: [2020, 2021, 2022, 2023, 2024],
    values: [141.57, 196.19, 237.52, 221.89, 233.66],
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
  { label: '65+ tahun', value: 7.0, color: '#2563eb' },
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
  { label: 'Indeks Pembangunan Manusia (IPM)', value: '75,02', year: 2024, source: 'BPS, IPM 2024' },
  { label: 'Umur harapan hidup', value: '74,15 tahun', year: 2024, source: 'BPS, IPM 2024' },
  { label: 'Rata-rata lama sekolah', value: '8,85 tahun', year: 2024, source: 'BPS, IPM 2024' },
  { label: 'Harapan lama sekolah', value: '13,21 tahun', year: 2024, source: 'BPS, IPM 2024' },
  { label: 'Rasio gini', value: '0,379', year: 2024, source: 'BPS, Gini Maret 2024' },
  { label: 'Penduduk miskin', value: '24,06 juta jiwa (8,57%)', year: 2024, source: 'BPS, Kemiskinan September 2024' },
  { label: 'Penduduk perkotaan', value: '58,6% dari total', year: 2024, source: 'BPS, Proyeksi Penduduk 2024' },
  { label: 'Kepadatan penduduk', value: '148 jiwa/km²', year: 2024, source: 'BPS, dihitung dari luas daratan 1,9 juta km²' },
];

export const TENAGA_KERJA = [
  { label: 'Angkatan kerja', value: '152,11 juta orang', year: 2024, source: 'BPS, Sakernas Agustus 2024' },
  { label: 'Penduduk bekerja', value: '144,64 juta orang', year: 2024, source: 'BPS, Sakernas Agustus 2024' },
  { label: 'Pengangguran terbuka (TPT)', value: '4,91%', year: 2024, source: 'BPS, Sakernas Agustus 2024' },
  { label: 'Pekerja informal', value: '58,85% dari yang bekerja', year: 2024, source: 'BPS, Sakernas Agustus 2024' },
  { label: 'Pekerja formal', value: '41,15% dari yang bekerja', year: 2024, source: 'BPS, Sakernas Agustus 2024' },
];

export const UPDATES = [
  { date: 'Jan 2025', text: 'BPS merilis angka kemiskinan September 2024: 8,57% — turun 0,46 poin dari Maret 2024 (9,03%), terendah sepanjang sejarah pencatatan.', route: '#/sosial' },
  { date: 'Nov 2024', text: 'Pengangguran terbuka Agustus 2024 sebesar 4,91% — turun 0,41 poin dari Agustus 2023 (5,32%).', route: '#/tenaga-kerja' },
  { date: 'Feb 2025', text: 'PDB 2024 tumbuh 5,03%; PDB per kapita mencapai Rp78,6 juta (sekitar US$4.960).', route: '#/ekonomi' },
  { date: 'Nov 2024', text: 'IPM 2024 mencapai 75,02 — naik 0,63 poin dari 2023; umur harapan hidup 74,15 tahun.', route: '#/sosial' },
];

// Search index: every indicator the site covers, with its page.
export const SEARCH_INDEX = [
  ...KPIS.map((k) => ({ label: k.label, detail: `${k.value} ${k.unit} — ${k.source}`, route: k.route })),
  { label: 'Pertumbuhan PDB 2024', detail: '5,03% (yoy) — BPS, PDB 2024', route: '#/ekonomi' },
  { label: 'PDB per kapita 2024', detail: 'Rp78,6 juta (US$4.960) — BPS, PDB 2024', route: '#/ekonomi' },
  { label: 'Ekspor 2024', detail: 'US$264,70 miliar — BPS, Statistik Perdagangan', route: '#/perdagangan' },
  { label: 'Impor 2024', detail: 'US$233,66 miliar — BPS, Statistik Perdagangan', route: '#/perdagangan' },
  { label: 'Neraca perdagangan 2024', detail: 'Surplus US$31,04 miliar — BPS', route: '#/perdagangan' },
  { label: 'Batu bara (ekspor terbesar)', detail: 'US$44,9 miliar — BPS, 2024', route: '#/perdagangan' },
  { label: 'Penduduk Jawa Barat', detail: '50,3 juta jiwa — BPS, Proyeksi 2024', route: '#/penduduk' },
  { label: 'Penduduk perkotaan', detail: '58,6% dari total — BPS, 2024', route: '#/penduduk' },
  { label: 'Rasio gini', detail: '0,379 — BPS, Maret 2024', route: '#/sosial' },
  { label: 'Umur harapan hidup', detail: '74,15 tahun — BPS, IPM 2024', route: '#/sosial' },
  { label: 'Angkatan kerja', detail: '152,11 juta orang — BPS, Sakernas Agustus 2024', route: '#/tenaga-kerja' },
  { label: 'Pekerja informal', detail: '58,85% dari yang bekerja — BPS, 2024', route: '#/tenaga-kerja' },
];
