// NusaStat — Statistik Indonesia. One job: run the site in the browser.
// Hash router, year filter, chart toggle and indicator search. No network:
// every view renders from data.js the moment it is needed.
//
//   #/                Beranda
//   #/penduduk        Penduduk
//   #/ekonomi         Ekonomi
//   #/tenaga-kerja    Ketenagakerjaan
//   #/sosial          Sosial & Kesehatan
//   #/perdagangan     Perdagangan
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.
import { META, SEARCH_INDEX, SERIES } from './data.js';
import { NAV, homeView, pendudukView, ekonomiView, tenagaKerjaView, sosialView, perdaganganView, missingView } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');
const searchInput = document.getElementById('search');
const searchResults = document.getElementById('search-results');

// One state object for the controls on the data pages. The year filter and
// the chart toggle survive navigation; the route itself comes from the hash.
// Default year is the latest data year, so the site opens on current figures.
const state = { year: Number(META.dataYear), chart: 'bar' };

const ROUTES = {
  '#/': homeView,
  '#/penduduk': pendudukView,
  '#/ekonomi': ekonomiView,
  '#/tenaga-kerja': tenagaKerjaView,
  '#/sosial': sosialView,
  '#/perdagangan': perdaganganView,
};

function currentRoute() {
  const hash = location.hash || '#/';
  return ROUTES[hash] ? hash : null;
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const view = route ? ROUTES[route] : missingView;
  document.title = route === '#/'
    ? 'NusaStat — Statistik Indonesia'
    : `${NAV.find((n) => n.route === route)?.label ?? 'NusaStat'} | NusaStat — Statistik Indonesia`;
  app.innerHTML = view(state);
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === route);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function closeSearch() {
  searchResults.classList.remove('open');
  searchResults.innerHTML = '';
}

function runSearch(q) {
  const query = q.trim().toLowerCase();
  if (query.length < 2) {
    closeSearch();
    return;
  }
  const hits = SEARCH_INDEX.filter(
    (item) => item.label.toLowerCase().includes(query) || item.detail.toLowerCase().includes(query),
  ).slice(0, 8);
  if (hits.length === 0) {
    searchResults.innerHTML = `<div class="search-empty">Tidak ada indikator bernama “${q.trim()}”. Coba “inflasi”, “ekspor”, atau “kemiskinan”.</div>`;
  } else {
    searchResults.innerHTML = hits
      .map((h) => `<a href="${h.route}">${h.label}<small>${h.detail}</small></a>`)
      .join('');
  }
  searchResults.classList.add('open');
}

// "Unduh CSV" buttons under charts: build the file in the browser from the
// same series the chart draws — no network, no new file in the repo.
function downloadCSV(key) {
  const s = SERIES[key];
  if (!s) return;
  const lines = ['tahun,nilai', ...s.years.map((y, i) => `${y},${s.values[i]}`)];
  const blob = new Blob([lines.join('\n') + '\n'], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `nusastat-${key}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// Controls live inside the rendered page, so wire them after every render.
app.addEventListener('click', (event) => {
  const csvBtn = event.target.closest('[data-csv]');
  if (csvBtn) {
    downloadCSV(csvBtn.dataset.csv);
    return;
  }
  const yearBtn = event.target.closest('[data-year]');
  if (yearBtn) {
    state.year = Number(yearBtn.dataset.year);
    render();
    return;
  }
  const chartBtn = event.target.closest('[data-chart]');
  if (chartBtn) {
    state.chart = chartBtn.dataset.chart;
    render();
  }
});

searchInput.addEventListener('input', () => runSearch(searchInput.value));
searchInput.addEventListener('focus', () => runSearch(searchInput.value));
searchResults.addEventListener('click', () => {
  closeSearch();
  searchInput.value = '';
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.search-wrap')) closeSearch();
});
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeSearch();
    searchInput.blur();
  }
});

window.addEventListener('hashchange', render);
render();
