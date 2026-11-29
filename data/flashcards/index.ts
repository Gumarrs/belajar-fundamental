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
  }
]
