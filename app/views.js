// NusaStat — Statistik Indonesia. One job: turn the data into pages.
// Each view returns an HTML string for one hash route. Every figure carries
// its source and year; every control on a page is wired by main.js.
import { META, KPIS, SERIES, PROVINSI, USIA, SEKTOR_PDB, KOMODITAS_EKSPOR, SOSIAL, TENAGA_KERJA, UPDATES } from './data.js';
import { barChart, lineChart, donutChart, sparkline, PALETTE } from './charts.js';

export const NAV = [
  { route: '#/', label: 'Beranda' },
  { route: '#/penduduk', label: 'Penduduk' },
  { route: '#/ekonomi', label: 'Ekonomi' },
  { route: '#/tenaga-kerja', label: 'Ketenagakerjaan' },
  { route: '#/sosial', label: 'Sosial & Kesehatan' },
  { route: '#/perdagangan', label: 'Perdagangan' },
];

function sourceLine(source) {
  return `<p class="source">Sumber: <b>${source}</b></p>`;
}

function yearControl(state) {
  const years = SERIES.penduduk.years;
  return `<div class="controls"><span class="ctl-label">Tahun:</span><span class="seg" role="group" aria-label="Pilih tahun">${years
    .map((y) => `<button type="button" data-year="${y}" class="${y === state.year ? 'active' : ''}">${y}</button>`)
    .join('')}</span></div>`;
}

function chartControl(state) {
  return `<div class="controls"><span class="ctl-label">Grafik:</span><span class="seg" role="group" aria-label="Jenis grafik">
    <button type="button" data-chart="bar" class="${state.chart === 'bar' ? 'active' : ''}">Batang</button>
    <button type="button" data-chart="line" class="${state.chart === 'line' ? 'active' : ''}">Garis</button>
  </span></div>`;
}

function chartFor(series, state, color) {
  const props = { years: series.years, values: series.values, label: series.label, color, highlightYear: state.year, decimals: series.decimals, changeLabels: series.changeLabels };
  return state.chart === 'line' ? lineChart(props) : barChart(props);
}

function valueAt(series, year) {
  const i = series.years.indexOf(year);
  return i === -1 ? null : series.values[i];
}

export function homeView() {
  const sparkFor = {
    penduduk: SERIES.penduduk.values,
    pdb: SERIES.pdbTumbuh.values,
    inflasi: SERIES.inflasi.values,
    tpt: SERIES.tpt.values,
    kemiskinan: SERIES.kemiskinan.values,
    ipm: SERIES.ipm.values,
  };
  const kpiCards = KPIS.map((k) => `<a class="kpi" href="${k.route}">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value">${k.value} <small>${k.unit}</small></div>
      <div class="kpi-delta ${k.tone}">${k.delta}</div>
      <div class="kpi-spark">${sparkline(sparkFor[k.id])}</div>
      <div class="kpi-note">${k.note}</div>
      <div class="source">Sumber: <b>${k.source}</b></div>
    </a>`).join('');
  const links = NAV.slice(1).map((n) => {
    const blurb = {
      '#/penduduk': '284,4 juta jiwa, sebaran provinsi, dan struktur umur.',
      '#/ekonomi': 'PDB, pertumbuhan, inflasi, dan sektor penggerak.',
      '#/tenaga-kerja': 'Angkatan kerja, pengangguran, dan pekerja informal.',
      '#/sosial': 'Kemiskinan, IPM, pendidikan, dan kesehatan.',
      '#/perdagangan': 'Ekspor, impor, neraca dagang, dan komoditas utama.',
    }[n.route];
    return `<a class="link-card" href="${n.route}"><h3>${n.label}</h3><p>${blurb}</p><span class="go">Lihat data →</span></a>`;
  }).join('');
  const updates = UPDATES.map((u) => `<li><span class="u-date">${u.date}</span><a href="${u.route}">${u.text}</a></li>`).join('');
  return `
  <div class="hero">
    <div class="hero-inner">
      <div class="hero-main">
        <h1>Statistik Indonesia, <span>satu tempat.</span></h1>
        <p>Angka resmi BPS untuk Indonesia — penduduk, ekonomi, pekerjaan, sosial, perdagangan.</p>
        <div class="hero-meta">Data: Badan Pusat Statistik (BPS) · Tahun data terbaru: ${META.dataYear} · Diperbarui ${META.updated} · Tanpa iklan, tanpa pelacak</div>
      </div>
      <aside class="hero-facts" aria-label="Sekilas Indonesia">
        <h2>Sekilas Indonesia</h2>
        <dl>
          <dt>Ibu kota</dt><dd>Jakarta</dd>
          <dt>Bahasa resmi</dt><dd>Bahasa Indonesia</dd>
          <dt>Mata uang</dt><dd>Rupiah (IDR)</dd>
          <dt>Zona waktu</dt><dd>WIB · WITA · WIT</dd>
          <dt>Provinsi</dt><dd>38</dd>
          <dt>Luas daratan</dt><dd>±1,9 juta km²</dd>
        </dl>
      </aside>
    </div>
  </div>
  <div class="section"><h2>Angka utama ${META.dataYear}</h2>
    <div class="kpi-grid">${kpiCards}</div>
  </div>
  <div class="section"><h2>Pertumbuhan ekonomi 2020–${META.dataYear}</h2>
    <div class="card"><div class="chart-box">${lineChart({ ...SERIES.pdbTumbuh, color: PALETTE.green })}</div>
    ${sourceLine('BPS, PDB — pertumbuhan year-on-year')}
    <p class="chart-note">Ekonomi sempat minus 2,07% pada 2020 (pandemi), lalu tumbuh di atas 5% selama empat tahun berturut-turut (2022–2025).</p>
    <button class="csv-btn" type="button" data-csv="pdbTumbuh">Unduh CSV</button></div>
  </div>
  <div class="section"><h2>Jelajahi berdasarkan topik</h2>
    <div class="link-cards">${links}</div>
  </div>
  <div class="section"><h2>Rilis BPS terbaru</h2>
    <div class="card"><ul class="update-list">${updates}</ul></div>
  </div>`;
}

export function pendudukView(state) {
  const pop = valueAt(SERIES.penduduk, state.year);
  const maxProv = Math.max(...PROVINSI.map((p) => p.value));
  const rows = PROVINSI.map((p) => `<tr><td>${p.name}</td><td><span class="prov-bar" style="width:${Math.round((p.value / maxProv) * 140)}px"></span><span class="num">${String(p.value).replace('.', ',')} juta</span></td></tr>`).join('');
  return `
  <div class="page-head"><div class="kicker">Topik · Penduduk</div>
    <h1>Penduduk Indonesia</h1>
    <p class="lede">Jumlah, sebaran, dan struktur umur penduduk — dasar dari hampir semua statistik lainnya.</p></div>
  ${yearControl(state)}
  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-label">Penduduk ${state.year}</div>
      <div class="kpi-value">${pop !== null ? String(pop).replace('.', ',') : '—'} <small>juta jiwa</small></div>
      <div class="kpi-note">Proyeksi pertengahan tahun</div>${sourceLine('BPS, Proyeksi Penduduk')}</div>
    <div class="kpi"><div class="kpi-label">Kepadatan (2025)</div>
      <div class="kpi-value">150 <small>jiwa/km²</small></div>
      <div class="kpi-note">Luas daratan ±1,9 juta km²</div>${sourceLine('BPS, 2025 (dihitung)')}</div>
    <div class="kpi"><div class="kpi-label">Penduduk perkotaan (2024)</div>
      <div class="kpi-value">58,6 <small>%</small></div>
      <div class="kpi-note">Mayoritas tinggal di kota</div>${sourceLine('BPS, Proyeksi Penduduk 2024')}</div>
  </div>
  <div class="section"><h2>Tren penduduk 2020–${META.dataYear}</h2>
    ${chartControl(state)}
    <div class="card"><div class="chart-box">${chartFor(SERIES.penduduk, state, PALETTE.green)}</div>
    ${sourceLine('BPS, Proyeksi Penduduk')}
    <p class="chart-note">Pilih tahun di atas untuk menyorot batangnya. Penduduk bertambah sekitar 2,5–3,1 juta jiwa setiap tahun.</p>
    <button class="csv-btn" type="button" data-csv="penduduk">Unduh CSV</button></div>
  </div>
  <div class="section"><h2>Struktur umur 2024</h2>
    <div class="card"><div class="chart-box">${donutChart({ parts: USIA, label: 'Penduduk menurut kelompok umur (%)' })}</div>
    ${sourceLine('BPS, Proyeksi Penduduk 2024')}
    <p class="chart-note">Indonesia masih dalam bonus demografi: 68,5% penduduk berada di usia produktif (15–64 tahun).</p></div>
  </div>
  <div class="section"><h2>Lima provinsi terpadat 2024</h2>
    <div class="card"><table class="data"><thead><tr><th>Provinsi</th><th class="num">Penduduk</th></tr></thead><tbody>${rows}</tbody></table>
    ${sourceLine('BPS, Proyeksi Penduduk 2024')}
    <p class="chart-note">Tiga provinsi di Pulau Jawa menampung sekitar 130 juta jiwa — sekitar 46% penduduk Indonesia.</p></div>
  </div>`;
}

export function ekonomiView(state) {
  const growth = valueAt(SERIES.pdbTumbuh, state.year);
  const infl = valueAt(SERIES.inflasi, state.year);
  const sektorRows = SEKTOR_PDB.map((s) => `<tr><td>${s.label}</td><td class="num">${String(s.value).replace('.', ',')}%</td></tr>`).join('');
  return `
  <div class="page-head"><div class="kicker">Topik · Ekonomi</div>
    <h1>Ekonomi Indonesia</h1>
    <p class="lede">PDB, pertumbuhan, inflasi, dan sektor yang menggerakkan ekonomi terbesar di Asia Tenggara.</p></div>
  ${yearControl(state)}
  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-label">Pertumbuhan PDB ${state.year}</div>
      <div class="kpi-value">${growth !== null ? String(growth).replace('.', ',') : '—'} <small>%</small></div>
      <div class="kpi-note">Year-on-year</div>${sourceLine('BPS, PDB')}</div>
    <div class="kpi"><div class="kpi-label">Inflasi ${state.year}</div>
      <div class="kpi-value">${infl !== null ? String(infl).replace('.', ',') : '—'} <small>%</small></div>
      <div class="kpi-note">Tahun kalender</div>${sourceLine('BPS, Inflasi')}</div>
    <div class="kpi"><div class="kpi-label">PDB per kapita (2025)</div>
      <div class="kpi-value">83,7 <small>Rp juta</small></div>
      <div class="kpi-note">Sekitar US$5.083,4</div>${sourceLine('BPS, PDB 2025')}</div>
  </div>
  <div class="section"><h2>Pertumbuhan PDB 2020–${META.dataYear}</h2>
    ${chartControl(state)}
    <div class="card"><div class="chart-box">${chartFor(SERIES.pdbTumbuh, state, PALETTE.green)}</div>
    ${sourceLine('BPS, PDB')}
    <p class="chart-note">PDB nominal 2025 mencapai Rp23.821,1 triliun. Pilih tahun di atas untuk menyorot angkanya.</p>
    <button class="csv-btn" type="button" data-csv="pdbTumbuh">Unduh CSV</button></div>
  </div>
  <div class="section"><h2>Inflasi 2020–${META.dataYear}</h2>
    <div class="card"><div class="chart-box">${lineChart({ ...SERIES.inflasi, color: PALETTE.amber })}</div>
    ${sourceLine('BPS, Inflasi')}
    <p class="chart-note">Inflasi melonjak ke 5,51% pada 2022 (kenaikan harga BBM), lalu naik ke 2,92% pada 2025 — masih dalam sasaran Bank Indonesia (2,5±1%).</p>
    <button class="csv-btn" type="button" data-csv="inflasi">Unduh CSV</button></div>
  </div>
  <div class="section"><h2>Sektor penggerak PDB 2024</h2>
    <div class="two-col">
      <div class="card"><div class="chart-box">${donutChart({ parts: SEKTOR_PDB.slice(0, 5).map((s, i) => ({ ...s, color: [PALETTE.green, PALETTE.amber, PALETTE.gold, PALETTE.teal, PALETTE.slate][i] })), label: 'Pangsa PDB menurut lapangan usaha (%)' })}</div></div>
      <div class="card"><table class="data"><thead><tr><th>Lapangan usaha</th><th class="num">Pangsa</th></tr></thead><tbody>${sektorRows}</tbody></table>
      ${sourceLine('BPS, PDB 2024')}</div>
    </div>
  </div>`;
}

export function tenagaKerjaView(state) {
  const tpt = valueAt(SERIES.tpt, state.year);
  const rows = TENAGA_KERJA.map((t) => `<tr><td>${t.label}</td><td class="num">${t.value}</td></tr>`).join('');
  return `
  <div class="page-head"><div class="kicker">Topik · Ketenagakerjaan</div>
    <h1>Tenaga Kerja Indonesia</h1>
    <p class="lede">Siapa yang bekerja, di mana, dan berapa banyak yang masih mencari pekerjaan.</p></div>
  ${yearControl(state)}
  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-label">Pengangguran terbuka ${state.year}</div>
      <div class="kpi-value">${tpt !== null ? String(tpt).replace('.', ',') : '—'} <small>%</small></div>
      <div class="kpi-note">Agustus, tingkat pengangguran terbuka</div>${sourceLine('BPS, Sakernas')}</div>
    <div class="kpi"><div class="kpi-label">Angkatan kerja (Agu 2025)</div>
      <div class="kpi-value">154,0 <small>juta orang</small></div>
      <div class="kpi-note">Dari 218,17 juta penduduk usia kerja</div>${sourceLine('BPS, Sakernas Agustus 2025')}</div>
    <div class="kpi"><div class="kpi-label">Jumlah penganggur (Agu 2025)</div>
      <div class="kpi-value">7,46 <small>juta orang</small></div>
      <div class="kpi-note">Turun dari 7,47 juta (Agu 2024)</div>${sourceLine('BPS, Sakernas Agustus 2025')}</div>
  </div>
  <div class="section"><h2>Pengangguran terbuka 2020–${META.dataYear}</h2>
    ${chartControl(state)}
    <div class="card"><div class="chart-box">${chartFor(SERIES.tpt, state, PALETTE.green)}</div>
    ${sourceLine('BPS, Sakernas Agustus')}
    <p class="chart-note">TPT = jumlah penganggur dibagi angkatan kerja. Pengangguran memuncak 7,07% pada Agustus 2020, lalu turun enam tahun berturut-turut ke 4,85%.</p>
    <button class="csv-btn" type="button" data-csv="tpt">Unduh CSV</button></div>
  </div>
  <div class="section"><h2>Formal vs informal 2024</h2>
    <div class="card"><div class="chart-box">${donutChart({ parts: [{ label: 'Pekerja formal', value: 41.15, color: PALETTE.green }, { label: 'Pekerja informal', value: 58.85, color: PALETTE.amber }], label: 'Penduduk bekerja menurut status (%)' })}</div>
    ${sourceLine('BPS, Sakernas Agustus 2024')}
    <p class="chart-note">Mayoritas penduduk bekerja masih di sektor informal — 58,85% dari 144,64 juta orang yang bekerja.</p></div>
  </div>
  <div class="section"><h2>Angka kunci ketenagakerjaan 2025</h2>
    <div class="card"><table class="data"><thead><tr><th>Indikator</th><th class="num">Nilai (2025)</th></tr></thead><tbody>${rows}</tbody></table>
    ${sourceLine('BPS, Sakernas Agustus 2025')}</div>
  </div>`;
}

export function sosialView(state) {
  const pov = valueAt(SERIES.kemiskinan, state.year);
  const rows = SOSIAL.map((s) => `<tr><td>${s.label}</td><td class="num">${s.value}</td></tr>`).join('');
  return `
  <div class="page-head"><div class="kicker">Topik · Sosial &amp; Kesehatan</div>
    <h1>Sosial &amp; Kesehatan</h1>
    <p class="lede">Kemiskinan, pembangunan manusia, pendidikan, dan kesehatan — ukuran kesejahteraan di luar PDB.</p></div>
  ${yearControl(state)}
  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-label">Kemiskinan ${state.year}</div>
      <div class="kpi-value">${pov !== null ? String(pov).replace('.', ',') : '—'} <small>%</small></div>
      <div class="kpi-note">Penduduk di bawah garis kemiskinan</div>${sourceLine('BPS, Kemiskinan')}</div>
    <div class="kpi"><div class="kpi-label">IPM (2025)</div>
      <div class="kpi-value">75,90 <small>poin</small></div>
      <div class="kpi-note">Kategori pembangunan manusia tinggi</div>${sourceLine('BPS, IPM 2025')}</div>
    <div class="kpi"><div class="kpi-label">Umur harapan hidup (2025)</div>
      <div class="kpi-value">74,47 <small>tahun</small></div>
      <div class="kpi-note">Naik dari 74,15 tahun (2024)</div>${sourceLine('BPS, IPM 2025')}</div>
  </div>
  <div class="section"><h2>Kemiskinan 2020–${META.dataYear}</h2>
    ${chartControl(state)}
    <div class="card"><div class="chart-box">${chartFor(SERIES.kemiskinan, state, PALETTE.amber)}</div>
    ${sourceLine('BPS, Kemiskinan (September; 2023 memakai Maret)')}
    <p class="chart-note">September 2025: 8,25% atau 23,36 juta jiwa — tingkat kemiskinan terendah sepanjang sejarah pencatatan BPS.</p>
    <button class="csv-btn" type="button" data-csv="kemiskinan">Unduh CSV</button></div>
  </div>
  <div class="section"><h2>Indikator sosial 2025</h2>
    <div class="card"><table class="data"><thead><tr><th>Indikator</th><th class="num">Nilai</th></tr></thead><tbody>${rows}</tbody></table>
    ${sourceLine('BPS, IPM 2025 · Kemiskinan September 2025 · Gini September 2025')}</div>
  </div>`;
}

export function perdaganganView(state) {
  const ex = valueAt(SERIES.ekspor, state.year);
  const im = valueAt(SERIES.impor, state.year);
  const bal = ex !== null && im !== null ? Math.round((ex - im) * 100) / 100 : null;
  const rows = KOMODITAS_EKSPOR.map((k) => `<tr><td>${k.name}<br><small style="color:var(--muted)">${k.note}</small></td><td class="num">US$${String(k.value).replace('.', ',')} M</td></tr>`).join('');
  const tradeRows = SERIES.ekspor.years.map((y, i) => {
    const b = Math.round((SERIES.ekspor.values[i] - SERIES.impor.values[i]) * 100) / 100;
    return `<tr><td>${y}</td><td class="num">${String(SERIES.ekspor.values[i]).replace('.', ',')}</td><td class="num">${String(SERIES.impor.values[i]).replace('.', ',')}</td><td class="num">${String(b).replace('.', ',')}</td></tr>`;
  }).join('');
  return `
  <div class="page-head"><div class="kicker">Topik · Perdagangan</div>
    <h1>Perdagangan Luar Negeri</h1>
    <p class="lede">Apa yang Indonesia jual ke dunia, apa yang dibeli, dan seberapa besar surplusnya.</p></div>
  ${yearControl(state)}
  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-label">Ekspor ${state.year}</div>
      <div class="kpi-value">${ex !== null ? 'US$' + String(ex).replace('.', ',') : '—'} <small>miliar</small></div>
      <div class="kpi-note">Nilai ekspor barang</div>${sourceLine('BPS, Statistik Perdagangan')}</div>
    <div class="kpi"><div class="kpi-label">Impor ${state.year}</div>
      <div class="kpi-value">${im !== null ? 'US$' + String(im).replace('.', ',') : '—'} <small>miliar</small></div>
      <div class="kpi-note">Nilai impor barang</div>${sourceLine('BPS, Statistik Perdagangan')}</div>
    <div class="kpi"><div class="kpi-label">Neraca dagang ${state.year}</div>
      <div class="kpi-value">${bal !== null ? 'US$' + String(bal).replace('.', ',') : '—'} <small>miliar</small></div>
      <div class="kpi-note">${bal !== null && bal >= 0 ? 'Surplus' : 'Defisit'}</div>${sourceLine('BPS, Statistik Perdagangan')}</div>
  </div>
  <div class="section"><h2>Ekspor 2020–${META.dataYear}</h2>
    ${chartControl(state)}
    <div class="card"><div class="chart-box">${chartFor(SERIES.ekspor, state, PALETTE.green)}</div>
    ${sourceLine('BPS, Statistik Perdagangan')}
    <p class="chart-note">Ekspor 2025 mencapai rekor US$282,91 miliar, naik 6,15% dari 2024 (US$266,53 miliar).</p>
    <button class="csv-btn" type="button" data-csv="ekspor">Unduh CSV</button></div>
  </div>
  <div class="section"><h2>Neraca perdagangan 2020–${META.dataYear} (US$ miliar)</h2>
    <div class="card"><div class="chart-box">${lineChart({ ...SERIES.neraca, color: PALETTE.green })}</div>
    ${sourceLine('BPS, Statistik Perdagangan — neraca dihitung dari ekspor minus impor')}
    <p class="chart-note">Surplus 2025 US$41,05 miliar — naik dari US$31,33 miliar (2024); Indonesia mencatat surplus enam tahun berturut-turut sejak 2020.</p>
    <button class="csv-btn" type="button" data-csv="neraca">Unduh CSV</button></div>
  </div>
  <div class="section"><h2>Ekspor vs impor 2020–2025 (US$ miliar)</h2>
    <div class="card"><table class="data"><thead><tr><th>Tahun</th><th class="num">Ekspor</th><th class="num">Impor</th><th class="num">Neraca</th></tr></thead><tbody>${tradeRows}</tbody></table>
    ${sourceLine('BPS, Statistik Perdagangan')}
    <p class="chart-note">Indonesia mencatat surplus perdagangan enam tahun berturut-turut sejak 2020.</p></div>
  </div>
  <div class="section"><h2>Komoditas ekspor terbesar 2024</h2>
    <div class="card"><table class="data"><thead><tr><th>Komoditas</th><th class="num">Nilai ekspor</th></tr></thead><tbody>${rows}</tbody></table>
    ${sourceLine('BPS, Statistik Perdagangan 2024')}</div>
  </div>`;
}

export function missingView() {
  return `<div class="page-head"><h1>Halaman tidak ditemukan</h1>
  <p class="lede">Tautan ini tidak mengarah ke halaman mana pun. Kembali ke <a href="#/">Beranda</a> atau pilih topik di navigasi atas.</p></div>`;
}
