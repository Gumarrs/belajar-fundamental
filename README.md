# Belajar Bareng Kak Agus

Platform belajar programming interaktif, **local-first** dan tanpa backend: tidak ada akun, API key, atau server database.

## Perubahan terbaru

- **Redesain visual dengan kepribadian sendiri.** Siang = *buku tulis* (kertas, garis biru, tinta pulpen, stabilo kuning, margin merah muda); malam = *papan tulis* (hijau tua, kapur putih/kuning/biru). Tipografi: Bricolage Grotesque (judul), Plus Jakarta Sans (isi), IBM Plex Mono (kode), Caveat (catatan tangan, hemat). Semua warna ada sebagai token di `app/assets/css/main.css` (`:root` dan `html.dark`). Sidebar kini datar dan menandai halaman aktif dengan sapuan stabilo; dashboard memakai satu halaman buku tulis rata kiri plus kertas tempel untuk Daily Challenge. Gradasi, pil badge, hero rata tengah, dan animasi masuk/stagger/pulse dihapus; gerak tersisa hanya untuk respons aksi (quiz benar/salah, flashcard, drawer, visualizer). Komponen `HeroIllustration` dan `StatCard` dihapus.
- **Perbaikan tampilan**: bentrok nama kelas `.sticky` (milik Tailwind untuk header) dengan kertas tempel diganti menjadi `.sticky-note`, sehingga header tidak lagi miring/teksnya hilang dan scroll horizontal hilang; teks hero kini duduk di atas garis buku; garis header dan logo sidebar sejajar; kalimat penyemangat di sidebar dihapus.
- **Penyeragaman desain**: semua halaman memakai pola yang sama (judul bagian bergaris tinta `sec-title`/`sec-head`, daftar berbaris `rows`/`row-link`, catatan `callout`, pilihan jawaban `opt`, kotak error `note-error`, angka `stat-num`), warna status memakai token (`text-ok`, `text-danger`), sudut kecil seragam, dan istilah menu/judul halaman berbahasa Indonesia (mis. Buku Kesalahan, Riwayat Kode, Simulasi Interview).

- **22 topik "Segera hadir" kini punya materi lengkap**: Python OOP (Classes, Inheritance, Encapsulation, Polymorphism, Abstraction), 13 topik Data Structures (String, Multidimensional Array, Singly/Doubly/Circular Linked List, Circular Queue, Deque, Hash Map, Set, AVL Tree, Priority Queue, Trie, Disjoint Set), dan 4 topik Algorithms (Heap Sort, Dijkstra, Topological Sort, Union Find). Semua topik di roadmap sekarang sudah tertulis (225 dari 225); semua kode contoh sudah dijalankan.

- **Kategori baru: Matematika (Mathematics & Quantitative Sciences)** dengan 7 course dan 45 materi tertulis, disusun dari dasar ke lanjut: Matematika Dasar, Aljabar dan Fungsi, Aljabar Linear, Kalkulus, Statistika dan Probabilitas, Logika Matematika dan Matematika Diskrit, Matematika Lanjut. Setiap bullet kurikulum menjadi satu materi yang membahas semua subtopiknya. Struktur: kategori (field opsional `category` pada `Course`) → course → chapter (module) → lesson. Halaman Learning Roadmap kini mengelompokkan course per kategori; course lama otomatis masuk "Programming & Engineering" dan tidak diubah. Ada 18 flashcard (deck "Matematika"). Semua blok Python dijalankan tanpa error.

- **2 course baru** (dari modul "System Problem Solving, AI Engineering & Cost Control F&B"):
  - `system-problem-solving` — *System Problem Solving & AI Engineering*: 22 materi (framework troubleshooting, metrics, kasus interview, memakai AI secara bertanggung jawab, system design, idempotency, cloud cost, interview bank).
  - `cost-control` — *Cost Control F&B*: 19 materi (margin ideal/expected/actual, COGS, UOM & recipe, stok, waste, cost driver, variance, finding, kamus biaya, EVM, ROI/NPV/IRR, BEP, GMROI, case study, checklist 10 hari).
  - Materi ada di `content/system-problem-solving/lessons.txt` dan `content/cost-control/lessons.txt`, topiknya di `data/roadmap/curriculum.ts`, plus 22 flashcard baru (deck "System & AI" dan "Cost Control"). Semua blok Python di materi sudah dijalankan tanpa error. Istilah/threshold Cost Control berasal dari catatan internal Jus Antara untuk belajar; definisi resmi mengikuti Finance dan SOP.

- **Nama** aplikasi menjadi *Belajar Bareng Kak Agus* (judul tab, sidebar, header, nama file backup). Nama database lokal (`codepath-academy`) sengaja **tidak diubah** agar progress pengguna yang sudah ada tidak hilang.
- **Dark mode**: tombol bulan/matahari di header. Pilihan disimpan di `localStorage` (`bbka-theme`); pertama kali mengikuti tema sistem. Warna ada di `app/assets/css/main.css` (`:root` dan `html.dark`); logika di `app/composables/useTheme.ts`. Monaco dan terminal xterm ikut berganti tema.
- **Animasi & interaksi**: transisi halaman, kartu muncul berurutan, hover kartu/tombol, progress bar dan angka statistik yang menghitung naik, flashcard membalik 3D, quiz (benar *pop*, salah *shake*), verdict challenge, node visualizer yang muncul dan bergeser halus. Semua dimatikan otomatis bila sistem memakai *reduce motion*.

- **Materi diperdalam**: seluruh 117 materi kini punya *Definition* (asal kata/arti harfiah + pengertian) dan *Explanation* (bahasa sederhana, analogi, contoh nyata). Explanation boleh berisi beberapa paragraf yang dipisah baris kosong; paragraf berawalan "Contoh" atau "Analogi" tampil sebagai kotak sorotan, dan paragraf berindentasi tampil dengan font mono (lihat `app/pages/learn/[course]/[lesson].vue`). Bagian materi lain tidak diubah.

- **Bank soal diperluas untuk mock interview**:
  - 107 soal coding baru yang sering keluar di tes kerja (array, hash map, two pointers, sliding window, stack, linked list, tree, graph, backtracking, dynamic programming, greedy, design seperti LRU Cache dan Trie), masing-masing dengan solusi JavaScript dan Python serta 5-8 test case termasuk kasus tepi. Ada juga 6 soal *debugging* baru dengan kode awal yang sengaja bermasalah.
  - 30 soal SQL kompleks baru (window function, CTE, recursive CTE, gaps and islands, pivot, median, running total, moving average, dll.) memakai 7 tabel tambahan di sample database: `categories`, `projects`, `assignments`, `logins`, `reviews`, `daily_revenue`, `salary_history`. Tabel lama tidak diubah.
  - 139 soal teori pilihan ganda (`data/challenges/theory.ts`): JavaScript, Python, OOP & desain, struktur data & algoritma, SQL & database, serta web & engineering. 30 di antaranya adalah soal "apa output kode ini?" yang jawabannya sudah diverifikasi dengan menjalankan kodenya.
  - **Mock Interview** kini punya pilihan jenis soal: Coding, SQL, Teori, atau Campuran. Jumlah soal sampai 20 dan durasi sampai 120 menit. Mode ujian menyembunyikan hint dan solusi; soal teori dibahas di akhir sesi.
  - Semua solusi coding diverifikasi dengan menjalankan JavaScript (Node) dan Python lalu membandingkan hasilnya satu sama lain; semua solusi SQL dijalankan pada seed database. Tes baru ada di `tests/core.test.ts`.

- **Penjelasan course Fundamentals ditulis ulang** agar lebih santai dan mudah dipelajari: tiap materi dibagi menjadi sub-bagian bernomor, dan setiap sub-bagian punya analogi serta contoh sendiri (75 sub-bagian di 17 materi), ditutup kotak "Hati-hati" dan "Ringkasnya". Halaman materi mendukung sub-judul (`## ...`) dan kotak "Hati-hati" (`app/pages/learn/[course]/[lesson].vue`). Semua hasil pada contoh kode sudah diuji dengan menjalankannya di Python dan Node.

## Status verifikasi (baca dulu)

Project ini dibuat di lingkungan **tanpa akses ke registry npm**, sehingga `npm install`, `nuxt build`, dan tampilan di browser **belum pernah dijalankan**.

Yang sudah diverifikasi:
- Test logika (`tests/core.test.ts`): sorting, heap, BST, graph, utilitas, kelengkapan materi, solusi JavaScript.
- Solusi Python dan SQL setiap soal, serta contoh kode materi (Python, JavaScript, SQL via SQLite bawaan Python).
- Logika worker JavaScript dan harness Python, diuji di Node dan CPython (bukan di Pyodide/browser).
- Pemeriksaan tipe TypeScript terhadap source dan komponen dengan *stub* buatan sendiri untuk Vue, Nuxt, dan library. Ini bukan pengganti `nuxt typecheck`.

Yang **belum** diverifikasi: resolusi versi dependency, build Vite, render halaman, Monaco, xterm, Dexie, Pyodide, dan sql.js di browser. Jalankan langkah di bawah dan perbaiki bila ada error pada tahap tersebut. Belum ada `package-lock.json`; commit file itu setelah install pertama berhasil.

## Menjalankan

Butuh Node.js 20.19+ (disarankan 22) dan npm.

```bash
npm install        # install dependencies
npm run dev        # development server di http://localhost:3000
npm test           # test logika
npm run typecheck  # pemeriksaan tipe Nuxt
npm run build      # build produksi
npm run preview    # menjalankan hasil build
```

Internet dibutuhkan saat runtime Python pertama kali dipakai (Pyodide diunduh dari cdn.jsdelivr.net) dan saat build pertama (font Google).

## Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Di Vercel: **Add New → Project**, pilih repository. Preset **Nuxt.js** terdeteksi otomatis.
3. Build command `npm run build`, tanpa environment variable. Klik **Deploy**.

Atau lewat CLI: `npx vercel` lalu `npx vercel --prod`.

## Fitur

| Area | Isi |
|---|---|
| Dashboard | Progress, materi dan soal selesai, continue learning, daily challenge, aktivitas |
| Learning | 18 course, 225 topik, **225 materi tertulis**, quiz, bookmark, progress |
| Playground | Monaco, Python (Pyodide), JavaScript (Web Worker), SQL (sql.js), input, output xterm, history |
| Challenges | 133 soal coding (JavaScript dan Python, termasuk 21 Hard dan 7 soal debugging) + 36 soal SQL; Accepted / Wrong Answer / Runtime Error |
| Visualizer | Array, Dynamic Array, Linked List, Stack, Queue, Binary Tree, BST, Heap, Graph, 5 algoritma sorting |
| SQL Playground | Sample database (departments, employees, products, customers, orders) dan explorer |
| Personal | Progress, flashcards (Leitner), mistake notebook, history, settings, export/import JSON |

## Keterbatasan

- Materi bersifat ringkas: satu quiz per materi.
- Database SQL Playground tidak disimpan; refresh atau pindah halaman mengembalikan data sampel. Database ini juga terpisah dari mode SQL di Code Playground.
- Input program diisi sebelum Run (tidak interaktif di terminal).
- Python hanya pustaka standar; tidak ada instalasi paket.
- Mock Interview adalah timed test dari bank soal, tanpa pewawancara AI. Sesi hilang bila halaman di-refresh.
- Visualizer: AVL, Trie, dan struktur lanjutan lain belum ada.
- Test case soal terlihat di source; evaluasi ini untuk latihan pribadi.
- Belum ada dark mode dan mode offline (PWA).

## Struktur

```
app/          components (layout, learning, editor, dsa, shared), composables, layouts, pages, assets
content/      materi per course
data/         roadmap, lessons (parser), challenges, flashcards, sample database
lib/          runner, algorithms, storage (Dexie), utils
workers/      js, python, sql
types/        tipe bersama
tests/        test logika
```

## Menambah materi

Tambahkan blok ke `content/<course>/lessons.txt`. Slug harus sama dengan judul topik di `data/roadmap/curriculum.ts` (huruf kecil, selain huruf/angka menjadi `-`, `!` menjadi `factorial`).

````text
=== avl-tree | AVL Tree
:: definition
...
:: explanation
...
:: syntax
```python
...
```
:: example
:: practical
:: mistakes
- ...
:: exercise
...
:: solution
:: quiz
? Pertanyaan
- opsi salah
* opsi benar
> penjelasan
:: summary
...
````

Bagian `example`, `practical`, dan `solution` memakai blok kode seperti `syntax`.

## Menambah soal

Tambahkan objek ke `data/challenges/coding.ts` atau `data/challenges/sql.ts`, lalu jalankan `npm test`.

## Data

Semua data tersimpan di IndexedDB browser (database `codepath-academy`). Menghapus data situs akan menghapusnya, jadi ekspor backup dari **Settings** secara berkala.

Kode pengguna dijalankan di Web Worker dengan batas waktu. Worker mencegah UI membeku, tetapi bukan sandbox keamanan; jangan menjalankan kode dari sumber yang tidak dipercaya.
