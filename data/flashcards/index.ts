import type { Flashcard } from '../../types'

export const flashcards: Flashcard[] = [
  {
    "id": "fundamentals-1",
    "deck": "Fundamentals",
    "front": "Apa itu variabel?",
    "back": "Nama yang merujuk ke sebuah nilai."
  },
  {
    "id": "fundamentals-2",
    "deck": "Fundamentals",
    "front": "Tiga struktur dasar logika program?",
    "back": "Sequence, selection, iteration."
  },
  {
    "id": "fundamentals-3",
    "deck": "Fundamentals",
    "front": "Apa syarat wajib rekursi?",
    "back": "Base case dan langkah yang mendekatinya."
  },
  {
    "id": "fundamentals-4",
    "deck": "Fundamentals",
    "front": "Beda parameter dan argumen?",
    "back": "Parameter ada di definisi; argumen adalah nilai saat dipanggil."
  },
  {
    "id": "python-1",
    "deck": "Python",
    "front": "Beda list dan tuple?",
    "back": "List mutable, tuple immutable."
  },
  {
    "id": "python-2",
    "deck": "Python",
    "front": "Fungsi yield?",
    "back": "Menjadikan function sebagai generator."
  },
  {
    "id": "python-3",
    "deck": "Python",
    "front": "Set kosong ditulis bagaimana?",
    "back": "set(), karena {} adalah dict."
  },
  {
    "id": "python-4",
    "deck": "Python",
    "front": "Apa itu list comprehension?",
    "back": "Sintaks ringkas membuat list: [expr for x in it if cond]."
  },
  {
    "id": "javascript-1",
    "deck": "JavaScript",
    "front": "Beda == dan ===?",
    "back": "=== tidak melakukan konversi tipe."
  },
  {
    "id": "javascript-2",
    "deck": "JavaScript",
    "front": "Apa itu closure?",
    "back": "Function yang mengingat variabel scope luarnya."
  },
  {
    "id": "javascript-3",
    "deck": "JavaScript",
    "front": "Mana lebih dulu: promise then atau setTimeout 0?",
    "back": "Promise then (microtask)."
  },
  {
    "id": "javascript-4",
    "deck": "JavaScript",
    "front": "Fungsi ?? ?",
    "back": "Memberi default hanya untuk null/undefined."
  },
  {
    "id": "sql-1",
    "deck": "SQL",
    "front": "Beda WHERE dan HAVING?",
    "back": "WHERE menyaring baris sebelum GROUP BY; HAVING menyaring grup."
  },
  {
    "id": "sql-2",
    "deck": "SQL",
    "front": "Beda INNER dan LEFT JOIN?",
    "back": "LEFT mempertahankan semua baris tabel kiri."
  },
  {
    "id": "sql-3",
    "deck": "SQL",
    "front": "Kepanjangan ACID?",
    "back": "Atomicity, Consistency, Isolation, Durability."
  },
  {
    "id": "sql-4",
    "deck": "SQL",
    "front": "UNION vs UNION ALL?",
    "back": "UNION menghapus duplikat."
  },
  {
    "id": "dsa-1",
    "deck": "DSA & Big O",
    "front": "Stack vs Queue?",
    "back": "Stack LIFO, Queue FIFO."
  },
  {
    "id": "dsa-2",
    "deck": "DSA & Big O",
    "front": "Kompleksitas binary search?",
    "back": "O(log n), data harus terurut."
  },
  {
    "id": "dsa-3",
    "deck": "DSA & Big O",
    "front": "Kompleksitas lookup hash table?",
    "back": "Rata-rata O(1), terburuk O(n)."
  },
  {
    "id": "dsa-4",
    "deck": "DSA & Big O",
    "front": "Struktur untuk BFS?",
    "back": "Queue."
  },
  {
      "id": "sys-1",
      "deck": "System & AI",
      "front": "Urutan pola berpikir system problem solving?",
      "back": "PROBLEM → DATA → HYPOTHESIS → TEST → ROOT CAUSE → ACTION → MEASURE."
  },
  {
      "id": "sys-2",
      "deck": "System & AI",
      "front": "Beda symptom dan root cause?",
      "back": "Symptom adalah gejala yang terlihat; root cause adalah penyebab utama yang terbukti dengan evidence."
  },
  {
      "id": "sys-3",
      "deck": "System & AI",
      "front": "Kenapa P95/P99 lebih informatif daripada rata-rata latency?",
      "back": "Rata-rata menyembunyikan tail latency; P95/P99 menunjukkan pengalaman request yang paling lambat."
  },
  {
      "id": "sys-4",
      "deck": "System & AI",
      "front": "API lambat, CPU rendah, DB connection pool hampir penuh. Dugaan awal?",
      "back": "Request menunggu koneksi/DB/lock/network; periksa active/idle connections, slow query, transaksi panjang, leak."
  },
  {
      "id": "sys-5",
      "deck": "System & AI",
      "front": "Apakah menaikkan pool size langsung solusi?",
      "back": "Tidak. Tanpa tahu kapasitas DB, itu bisa memperburuk bottleneck."
  },
  {
      "id": "sys-6",
      "deck": "System & AI",
      "front": "Queue masuk 1.000/menit, worker 700/menit. Apa artinya?",
      "back": "Backlog bertambah 300/menit karena throughput consumer lebih rendah dari producer."
  },
  {
      "id": "sys-7",
      "deck": "System & AI",
      "front": "Langkah mitigate vs corrective?",
      "back": "Mitigate mengurangi dampak segera (cache, fallback, rollback); corrective memperbaiki penyebabnya."
  },
  {
      "id": "sys-8",
      "deck": "System & AI",
      "front": "Apa yang harus diberikan ke AI saat investigasi?",
      "back": "Context, problem, expected, actual, evidence, dan constraints (mis. jangan ubah file, jangan deploy)."
  },
  {
      "id": "sys-9",
      "deck": "System & AI",
      "front": "Kapan berhenti prompting dan ubah pendekatan?",
      "back": "Saat AI mengulang solusi tanpa evidence baru, context tidak lengkap, atau tidak ada reproducible case."
  },
  {
      "id": "sys-10",
      "deck": "System & AI",
      "front": "Kenapa timeout pembayaran tidak berarti transaksi gagal?",
      "back": "Server mungkin sudah memproses tetapi response tidak sampai; gunakan idempotency key dan reconciliation."
  },
  {
      "id": "cc-1",
      "deck": "Cost Control",
      "front": "Apa itu Cost Control?",
      "back": "Pengendalian biaya agar biaya terkendali dan margin tetap bagus."
  },
  {
      "id": "cc-2",
      "deck": "Cost Control",
      "front": "Rumus COGS %?",
      "back": "COGS ÷ Net Sales × 100%."
  },
  {
      "id": "cc-3",
      "deck": "Cost Control",
      "front": "Rumus Gross Margin dan Gross Profit?",
      "back": "Gross Margin % = 100% − COGS %; Gross Profit = Net Sales − COGS."
  },
  {
      "id": "cc-4",
      "deck": "Cost Control",
      "front": "Beda Ideal, Expected, dan Actual Margin?",
      "back": "Ideal: sesuai standar recipe; Expected: realistis setelah erosion normal; Actual: realisasi dari Finance/P&L."
  },
  {
      "id": "cc-5",
      "deck": "Cost Control",
      "front": "Rumus pemakaian stok (usage)?",
      "back": "Stok Awal + IN + TI − TO − Stok Akhir."
  },
  {
      "id": "cc-6",
      "deck": "Cost Control",
      "front": "Empat kelompok Cost Driver?",
      "back": "Cost Overrun, Complement Gap, Packaging Cost, Variable Cost."
  },
  {
      "id": "cc-7",
      "deck": "Cost Control",
      "front": "Beda 2 percentage points dan 2% relatif?",
      "back": "Expected 53% vs actual 51% = 2 pp; relatifnya 2/53 ≈ 3,77%."
  },
  {
      "id": "cc-8",
      "deck": "Cost Control",
      "front": "Rumus Variance Usage?",
      "back": "Actual usage − Expected usage (tentukan konvensi tanda)."
  },
  {
      "id": "cc-9",
      "deck": "Cost Control",
      "front": "Rumus Yield/Rendemen?",
      "back": "Output bersih ÷ input bahan × 100%."
  },
  {
      "id": "cc-10",
      "deck": "Cost Control",
      "front": "Rumus CPI dan artinya?",
      "back": "CPI = EV ÷ AC. CPI > 1 efisien; < 1 biaya lebih besar dari nilai yang diperoleh."
  },
  {
      "id": "cc-11",
      "deck": "Cost Control",
      "front": "Rumus BEP unit?",
      "back": "Fixed cost ÷ (harga jual − variable cost per unit)."
  },
  {
      "id": "cc-12",
      "deck": "Cost Control",
      "front": "Rumus GMROI?",
      "back": "Gross margin dollars ÷ average inventory cost (sebutkan periodenya)."
  },
  {
    "id": "math-1",
    "deck": "Matematika",
    "front": "Sistem bilangan: urutan himpunan dari kecil ke besar?",
    "back": "Asli ⊂ Bulat ⊂ Rasional ⊂ Real ⊂ Kompleks (irasional adalah real yang tidak rasional)."
  },
  {
    "id": "math-2",
    "deck": "Matematika",
    "front": "Urutan operasi hitung?",
    "back": "Kurung, pangkat/akar, kali/bagi (kiri ke kanan), tambah/kurang (kiri ke kanan)."
  },
  {
    "id": "math-3",
    "deck": "Matematika",
    "front": "Rumus kuadrat (abc)?",
    "back": "x = (−b ± √(b² − 4ac)) / 2a."
  },
  {
    "id": "math-4",
    "deck": "Matematika",
    "front": "Definisi logaritma?",
    "back": "log_a(b) = c berarti a^c = b."
  },
  {
    "id": "math-5",
    "deck": "Matematika",
    "front": "Suku ke-n barisan aritmetika dan geometri?",
    "back": "Aritmetika: a + (n−1)b. Geometri: a·r^(n−1)."
  },
  {
    "id": "math-6",
    "deck": "Matematika",
    "front": "Rumus determinan matriks 2×2?",
    "back": "ad − bc untuk [[a,b],[c,d]]."
  },
  {
    "id": "math-7",
    "deck": "Matematika",
    "front": "Apa itu eigenvector?",
    "back": "Vektor v tak nol dengan Av = λv; arahnya tidak berubah oleh transformasi, hanya diskalakan oleh λ."
  },
  {
    "id": "math-8",
    "deck": "Matematika",
    "front": "Aturan rantai turunan?",
    "back": "d/dx f(g(x)) = f'(g(x))·g'(x)."
  },
  {
    "id": "math-9",
    "deck": "Matematika",
    "front": "Teorema Dasar Kalkulus?",
    "back": "Integral tentu f dari a ke b = F(b) − F(a), dengan F antiturunan f."
  },
  {
    "id": "math-10",
    "deck": "Matematika",
    "front": "Rumus Teorema Bayes?",
    "back": "P(A|B) = P(B|A)·P(A) / P(B)."
  },
  {
    "id": "math-11",
    "deck": "Matematika",
    "front": "Beda varians dan standar deviasi?",
    "back": "Standar deviasi adalah akar kuadrat varians, satuannya sama dengan data."
  },
  {
    "id": "math-12",
    "deck": "Matematika",
    "front": "Apa isi Teorema Limit Pusat?",
    "back": "Rata-rata sampel besar mendekati distribusi normal, apa pun bentuk populasinya (varians terhingga)."
  },
  {
    "id": "math-13",
    "deck": "Matematika",
    "front": "Kontraposisi dari p → q?",
    "back": "¬q → ¬p, ekuivalen dengan p → q."
  },
  {
    "id": "math-14",
    "deck": "Matematika",
    "front": "Permutasi vs kombinasi?",
    "back": "Permutasi memperhatikan urutan: n!/(n−r)!; kombinasi tidak: n!/(r!(n−r)!)."
  },
  {
    "id": "math-15",
    "deck": "Matematika",
    "front": "Langkah induksi matematika?",
    "back": "Basis (P(1) benar) lalu langkah induksi (P(k) benar ⇒ P(k+1) benar)."
  },
  {
    "id": "math-16",
    "deck": "Matematika",
    "front": "Apa itu galat (error) numerik?",
    "back": "Selisih antara nilai hampiran dan nilai sebenarnya (absolut atau relatif)."
  },
  {
    "id": "math-17",
    "deck": "Matematika",
    "front": "Entropi Shannon?",
    "back": "H = −Σ p·log₂(p), ukuran ketidakpastian dalam bit."
  },
  {
    "id": "math-18",
    "deck": "Matematika",
    "front": "Apa itu kongruensi modulo?",
    "back": "a ≡ b (mod n) berarti n habis membagi (a − b)."
  }
]
