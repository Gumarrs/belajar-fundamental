# Belajar Bareng Kak Agus

Platform belajar programming interaktif, **local-first** dan tanpa backend: tidak ada akun, API key, atau server database.

## Perubahan terbaru

- **Nama** aplikasi menjadi *Belajar Bareng Kak Agus* (judul tab, sidebar, header, nama file backup). Nama database lokal (`codepath-academy`) sengaja **tidak diubah** agar progress pengguna yang sudah ada tidak hilang.
- **Dark mode**: tombol bulan/matahari di header. Pilihan disimpan di `localStorage` (`bbka-theme`); pertama kali mengikuti tema sistem. Warna ada di `app/assets/css/main.css` (`:root` dan `html.dark`); logika di `app/composables/useTheme.ts`. Monaco dan terminal xterm ikut berganti tema.
- **Animasi & interaksi**: transisi halaman, kartu muncul berurutan, hover kartu/tombol, progress bar dan angka statistik yang menghitung naik, flashcard membalik 3D, quiz (benar *pop*, salah *shake*), verdict challenge, node visualizer yang muncul dan bergeser halus. Semua dimatikan otomatis bila sistem memakai *reduce motion*.

- **Materi diperdalam**: seluruh 117 materi kini punya *Definition* (asal kata/arti harfiah + pengertian) dan *Explanation* (bahasa sederhana, analogi, contoh nyata). Explanation boleh berisi beberapa paragraf yang dipisah baris kosong; paragraf berawalan "Contoh" atau "Analogi" tampil sebagai kotak sorotan, dan paragraf berindentasi tampil dengan font mono (lihat `app/pages/learn/[course]/[lesson].vue`). Bagian materi lain tidak diubah.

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
| Learning | 9 course, 139 topik, **117 materi tertulis**, quiz, bookmark, progress |
| Playground | Monaco, Python (Pyodide), JavaScript (Web Worker), SQL (sql.js), input, output xterm, history |
| Challenges | 26 soal coding (JavaScript dan Python) + 6 soal SQL; Accepted / Wrong Answer / Runtime Error |
| Visualizer | Array, Dynamic Array, Linked List, Stack, Queue, Binary Tree, BST, Heap, Graph, 5 algoritma sorting |
| SQL Playground | Sample database (departments, employees, products, customers, orders) dan explorer |
| Personal | Progress, flashcards (Leitner), mistake notebook, history, settings, export/import JSON |

## Keterbatasan

- 22 topik lanjutan baru berupa kerangka dan ditandai **Segera hadir** di roadmap.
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
