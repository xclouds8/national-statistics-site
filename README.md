# NusaStat — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xclouds8/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xclouds8/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Statistik Indonesia dari BPS — penduduk, ekonomi, ketenagakerjaan, sosial, dan perdagangan — dalam satu situs statis yang bisa dibuka dari desktop maupun ponsel, tanpa jaringan dan tanpa pelacak.

## Isi

- **Beranda** — angka utama 2025, tren pertumbuhan PDB, dan rilis BPS terbaru.
- **Penduduk** — jumlah, tren 2020–2025, struktur umur, lima provinsi terpadat.
- **Ekonomi** — PDB, pertumbuhan, inflasi, dan sektor penggerak.
- **Ketenagakerjaan** — pengangguran terbuka, angkatan kerja, pekerja formal/informal.
- **Sosial & Kesehatan** — kemiskinan, IPM, pendidikan, dan kesehatan.
- **Perdagangan** — ekspor, impor, neraca dagang, dan komoditas utama.

Setiap angka disertai sumber dan tahunnya. Semua kontrol berfungsi: navigasi antar topik, filter tahun (2020–2025), alih grafik batang/garis, pencarian indikator, dan unduh CSV per grafik.

## Menjalankan

Buka `app/index.html` di browser, atau layani folder `app/` dari server statis mana pun. Tidak ada build step, tidak ada framework, tidak ada request jaringan.

## Struktur

- `app/index.html` — kerangka halaman (header, navigasi, pencarian, footer)
- `app/data.js` — semua angka, lengkap dengan sumber dan tahun
- `app/charts.js` — grafik SVG murni (batang, garis, donat)
- `app/views.js` — halaman per topik
- `app/main.js` — router hash, filter tahun, alih grafik, pencarian, unduh CSV
- `app/style.css` — seluruh tampilan
- `main.ts` — entrypoint: menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json`
- `vendor/makefun-frontend.ts` — pustaka dossier dari kit make.fun
- `screenshots/` — 4 tangkapan layar situs yang sedang berjalan

## Sumber data

Badan Pusat Statistik (BPS) — Berita Resmi Statistik, Publikasi, dan Sakernas. Situs ini independen dan tidak berafiliasi dengan BPS.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
