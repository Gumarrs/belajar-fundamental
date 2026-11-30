import type { TheoryQuestion } from '../../types'

// Soal teori untuk mock interview. Jawaban benar ada di `answer` (indeks dari `options`).
// Soal dengan `code` (prediksi output) sudah diverifikasi dengan menjalankan kodenya.
export const theoryQuestions: TheoryQuestion[] = [
    {
      "id": "th-js-001",
      "topic": "JavaScript",
      "difficulty": "Beginner",
      "question": "Apa hasil dari typeof null di JavaScript?",
      "options": [
        "'null'",
        "'number'",
        "'undefined'",
        "'object'"
      ],
      "answer": 3,
      "explanation": "Ini bug historis sejak versi awal JavaScript yang dipertahankan demi kompatibilitas. Untuk mengecek null gunakan x === null."
    },
    {
      "id": "th-js-002",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Manakah pernyataan yang benar tentang operator === ?",
      "options": [
        "Membandingkan nilai sekaligus tipe tanpa konversi tipe otomatis",
        "Hanya membandingkan tipe data",
        "Sama persis dengan == tetapi lebih lambat",
        "Membandingkan alamat memori untuk semua tipe, termasuk angka"
      ],
      "answer": 0,
      "explanation": "=== disebut strict equality. 5 === \"5\" bernilai false, sedangkan 5 == \"5\" bernilai true karena == melakukan koersi tipe."
    },
    {
      "id": "th-js-003",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Apa yang dijamin oleh const pada const arr = [1, 2]?",
      "options": [
        "Variabel arr tidak bisa ditugaskan ulang, tetapi isi array masih bisa diubah",
        "Isi array tidak bisa diubah sama sekali",
        "Array otomatis menjadi immutable secara mendalam",
        "arr hanya bisa dibaca di dalam blok tempat ia dibuat saja"
      ],
      "answer": 0,
      "explanation": "const mengunci binding (penugasan ulang), bukan isi object. arr.push(3) tetap berhasil. Untuk membekukan isi gunakan Object.freeze."
    },
    {
      "id": "th-js-004",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Apa yang terjadi jika variabel yang dideklarasikan dengan let diakses sebelum barisnya dijalankan?",
      "options": [
        "ReferenceError karena variabel berada di temporal dead zone",
        "Bernilai null",
        "Bernilai undefined",
        "Bernilai 0"
      ],
      "answer": 0,
      "explanation": "let dan const di-hoist, tetapi tidak bisa diakses sebelum deklarasi (temporal dead zone). Berbeda dengan var yang bernilai undefined."
    },
    {
      "id": "th-js-005",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa definisi closure yang paling tepat?",
      "options": [
        "Function yang dipanggil di dalam function lain",
        "Function yang tetap mengingat variabel dari scope tempat ia dibuat, walau scope luar sudah selesai",
        "Blok kode yang dibatasi kurung kurawal",
        "Function tanpa nama yang langsung dijalankan"
      ],
      "answer": 1,
      "explanation": "Closure memungkinkan state privat, contohnya penghitung yang dibuat lewat function pabrik."
    },
    {
      "id": "th-js-006",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Arrow function menentukan nilai this dari mana?",
      "options": [
        "Selalu dari object global",
        "Dari scope leksikal tempat arrow function ditulis",
        "Dari argumen pertama saat dipanggil",
        "Dari object yang memanggilnya"
      ],
      "answer": 1,
      "explanation": "Arrow function tidak punya this sendiri. Karena itu kurang cocok dijadikan method object yang membutuhkan this miliknya."
    },
    {
      "id": "th-js-007",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Mana yang dijalankan lebih dulu: callback Promise.then atau callback setTimeout(fn, 0)?",
      "options": [
        "Callback setTimeout, karena waktunya 0 ms",
        "Urutannya acak dan tergantung browser",
        "Callback Promise.then, karena masuk antrean microtask",
        "Keduanya sama-sama berjalan bersamaan"
      ],
      "answer": 2,
      "explanation": "Event loop mengosongkan microtask (Promise) sebelum mengambil macrotask berikutnya (setTimeout)."
    },
    {
      "id": "th-js-008",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Jika salah satu promise di dalam Promise.all ditolak (rejected), apa hasilnya?",
      "options": [
        "Promise.all langsung ditolak dengan alasan dari promise yang pertama gagal",
        "Hasilnya berupa array berisi null untuk promise yang gagal",
        "Promise yang gagal diabaikan otomatis",
        "Promise.all tetap menunggu semuanya lalu mengembalikan array campuran"
      ],
      "answer": 0,
      "explanation": "Gunakan Promise.allSettled bila ingin menunggu semua dan mendapat status tiap promise."
    },
    {
      "id": "th-js-009",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Function yang ditandai async selalu mengembalikan apa?",
      "options": [
        "Sebuah Promise",
        "Sebuah callback",
        "undefined",
        "Nilai yang langsung di-return apa adanya"
      ],
      "answer": 0,
      "explanation": "Nilai yang di-return otomatis dibungkus Promise yang fulfilled, dan error yang dilempar menjadi Promise yang rejected."
    },
    {
      "id": "th-js-010",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Jika properti tidak ditemukan pada sebuah object, ke mana JavaScript mencarinya selanjutnya?",
      "options": [
        "Ke prototype chain object tersebut",
        "Langsung mengembalikan undefined tanpa mencari lagi",
        "Ke object global window saja",
        "Ke object induk di DOM"
      ],
      "answer": 0,
      "explanation": "Pencarian naik melalui prototype satu per satu sampai ketemu atau habis (menghasilkan undefined)."
    },
    {
      "id": "th-js-011",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Apa perbedaan utama map dan forEach pada array?",
      "options": [
        "map mengembalikan array baru dari hasil callback, forEach mengembalikan undefined",
        "map hanya bisa dipakai pada array angka",
        "forEach lebih cepat karena bisa berjalan paralel",
        "map mengubah array asli sedangkan forEach tidak"
      ],
      "answer": 0,
      "explanation": "Gunakan map untuk transformasi, forEach untuk efek samping seperti logging."
    },
    {
      "id": "th-js-012",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa yang dilakukan spread pada const copy = { ...obj }?",
      "options": [
        "Membuat salinan mendalam sepenuhnya",
        "Membuat salinan dangkal: object bersarang tetap berbagi referensi dengan aslinya",
        "Hanya menyalin properti bertipe string",
        "Membuat referensi yang sama dengan obj"
      ],
      "answer": 1,
      "explanation": "Untuk salinan dalam gunakan structuredClone(obj)."
    },
    {
      "id": "th-js-013",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Cara yang benar untuk mengecek apakah sebuah nilai adalah NaN?",
      "options": [
        "x === NaN",
        "x == NaN",
        "Number.isNaN(x)",
        "typeof x === \"NaN\""
      ],
      "answer": 2,
      "explanation": "NaN tidak sama dengan dirinya sendiri (NaN === NaN bernilai false), jadi perbandingan langsung tidak bekerja."
    },
    {
      "id": "th-js-014",
      "topic": "JavaScript",
      "difficulty": "Hard",
      "question": "Apa tujuan debounce pada event seperti mengetik di kolom pencarian?",
      "options": [
        "Membatalkan semua event setelah event pertama",
        "Menjalankan fungsi dua kali agar hasilnya akurat",
        "Membatasi eksekusi paling banyak sekali per interval tetap",
        "Menunda eksekusi sampai tidak ada pemicu baru selama jeda tertentu"
      ],
      "answer": 3,
      "explanation": "Throttle membatasi frekuensi (maksimal sekali per interval), sedangkan debounce menunggu hingga pemicu berhenti."
    },
    {
      "id": "th-js-015",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa itu event delegation?",
      "options": [
        "Memindahkan event ke thread lain",
        "Menghentikan event agar tidak naik ke elemen induk",
        "Memasang listener berbeda di setiap elemen anak",
        "Memasang satu listener di elemen induk untuk menangani event dari banyak elemen anak"
      ],
      "answer": 3,
      "explanation": "Memanfaatkan event bubbling. Hemat memori dan otomatis berlaku untuk elemen yang ditambahkan kemudian."
    },
    {
      "id": "th-js-016",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Mana pasangan yang benar tentang undefined dan null?",
      "options": [
        "null berarti belum diberi nilai, undefined berarti sengaja dikosongkan",
        "Keduanya identik dan bisa dipertukarkan",
        "undefined hanya muncul pada array",
        "undefined berarti belum diberi nilai, null berarti sengaja dikosongkan"
      ],
      "answer": 3,
      "explanation": "Contoh: variabel yang dideklarasikan tanpa nilai adalah undefined; null ditetapkan secara eksplisit oleh programmer."
    },
    {
      "id": "th-js-017",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Manakah method array berikut yang TIDAK mengubah array aslinya?",
      "options": [
        "slice",
        "reverse",
        "sort",
        "splice"
      ],
      "answer": 0,
      "explanation": "splice, sort, reverse, dan push mengubah array di tempat. slice mengembalikan salinan sebagian."
    },
    {
      "id": "th-js-018",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa efek Object.freeze(obj)?",
      "options": [
        "Membuat seluruh object bersarang menjadi immutable",
        "Mencegah penambahan, penghapusan, dan perubahan properti obj (secara dangkal)",
        "Menyembunyikan properti dari Object.keys",
        "Hanya mencegah penghapusan properti"
      ],
      "answer": 1,
      "explanation": "Freeze bersifat dangkal: properti berupa object masih bisa diubah isinya."
    },
    {
      "id": "th-js-019",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa perbedaan call, apply, dan bind?",
      "options": [
        "call dan apply langsung memanggil function (argumen berbeda cara), bind mengembalikan function baru dengan this terikat",
        "Hanya bind yang bisa mengatur nilai this",
        "Ketiganya mengembalikan function baru",
        "call hanya untuk arrow function"
      ],
      "answer": 0,
      "explanation": "call(this, a, b), apply(this, [a, b]), bind(this) menghasilkan function yang dipanggil nanti."
    },
    {
      "id": "th-js-020",
      "topic": "JavaScript",
      "difficulty": "Hard",
      "question": "Mana penyebab memory leak yang paling umum pada aplikasi JavaScript?",
      "options": [
        "Event listener, timer, atau referensi global yang tidak pernah dibersihkan",
        "Memakai arrow function",
        "Menggunakan const terlalu banyak",
        "Memanggil function terlalu sering"
      ],
      "answer": 0,
      "explanation": "Referensi yang tertahan membuat garbage collector tidak bisa membebaskan memori. Bersihkan listener dan interval saat tidak dipakai."
    },
    {
      "id": "th-js-021",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Apa itu callback hell dan bagaimana mengatasinya?",
      "options": [
        "Callback tanpa parameter; diatasi dengan arrow function",
        "Callback bersarang dalam yang sulit dibaca; diatasi dengan Promise atau async/await",
        "Error saat callback dipanggil dua kali; diatasi dengan try/catch",
        "Callback yang lambat; diatasi dengan setTimeout"
      ],
      "answer": 1,
      "explanation": "Promise dan async/await membuat alur asinkron terbaca berurutan dari atas ke bawah."
    },
    {
      "id": "th-js-022",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa perbedaan spread dan rest operator (...)?",
      "options": [
        "Keduanya sama persis",
        "Spread memecah iterable menjadi elemen terpisah, rest mengumpulkan elemen menjadi satu array",
        "Spread hanya untuk object, rest hanya untuk array",
        "Rest memecah array, spread mengumpulkan argumen"
      ],
      "answer": 1,
      "explanation": "Spread dipakai saat memanggil atau membuat literal (f(...arr)), rest di parameter atau destructuring (function f(...args))."
    },
    {
      "id": "th-js-023",
      "topic": "JavaScript",
      "difficulty": "Hard",
      "question": "Mengapa let pada for (let i...) berbeda dari var untuk closure di dalam loop?",
      "options": [
        "Tidak ada perbedaan, hanya gaya penulisan",
        "let membuat binding baru untuk setiap iterasi sehingga closure menangkap nilai i masing-masing",
        "let lebih cepat sehingga nilai tersimpan",
        "var membuat variabel baru di tiap iterasi"
      ],
      "answer": 1,
      "explanation": "Pada var, semua closure berbagi satu variabel i yang akhirnya bernilai nilai akhir loop."
    },
    {
      "id": "th-js-024",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Apa output kode berikut?",
      "options": [
        "number",
        "undefined",
        "NaN",
        "error"
      ],
      "answer": 0,
      "explanation": "NaN secara teknis adalah nilai bertipe number.",
      "code": "console.log(typeof NaN);",
      "lang": "javascript"
    },
    {
      "id": "th-js-025",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Apa output kode berikut?",
      "options": [
        "TypeError",
        "true",
        "false",
        "undefined"
      ],
      "answer": 2,
      "explanation": "Bilangan desimal biner (floating point) tidak presisi: 0.1 + 0.2 adalah 0.30000000000000004.",
      "code": "console.log(0.1 + 0.2 === 0.3);",
      "lang": "javascript"
    },
    {
      "id": "th-js-026",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "8 2",
        "53 53",
        "8 8",
        "53 2"
      ],
      "answer": 3,
      "explanation": "Operator + dengan string melakukan penyambungan teks, sedangkan - memaksa konversi ke angka.",
      "code": "console.log('5' + 3, '5' - 3);",
      "lang": "javascript"
    },
    {
      "id": "th-js-027",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "0,1,2",
        "3,3,3",
        "undefined,undefined,undefined",
        "2,2,2"
      ],
      "answer": 1,
      "explanation": "var tidak punya block scope sehingga semua callback melihat nilai akhir i, yaitu 3.",
      "code": "const out = [];\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => {\n    out.push(i);\n    if (out.length === 3) console.log(out.join(','));\n  }, 0);\n}",
      "lang": "javascript"
    },
    {
      "id": "th-js-028",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "0,0,0",
        "0,1,2",
        "2,1,0",
        "3,3,3"
      ],
      "answer": 1,
      "explanation": "let membuat binding baru per iterasi, sehingga tiap closure menangkap nilainya sendiri.",
      "code": "const out = [];\nfor (let i = 0; i < 3; i++) {\n  setTimeout(() => {\n    out.push(i);\n    if (out.length === 3) console.log(out.join(','));\n  }, 0);\n}",
      "lang": "javascript"
    },
    {
      "id": "th-js-029",
      "topic": "JavaScript",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "ACDB",
        "ABCD",
        "ADBC",
        "ADCB"
      ],
      "answer": 3,
      "explanation": "Kode sinkron (A, D) jalan dulu, lalu microtask Promise (C), baru macrotask setTimeout (B).",
      "code": "const log = [];\nlog.push('A');\nsetTimeout(() => { log.push('B'); console.log(log.join('')); }, 0);\nPromise.resolve().then(() => log.push('C'));\nlog.push('D');",
      "lang": "javascript"
    },
    {
      "id": "th-js-030",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "function function",
        "undefined undefined",
        "undefined function",
        "function undefined"
      ],
      "answer": 3,
      "explanation": "Function declaration di-hoist penuh, sedangkan var hanya deklarasinya yang di-hoist (bernilai undefined sampai baris penugasan).",
      "code": "console.log(typeof hoisted, typeof notHoisted);\nfunction hoisted() {}\nvar notHoisted = function () {};",
      "lang": "javascript"
    },
    {
      "id": "th-js-031",
      "topic": "JavaScript",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "1,1,1",
        "1,2,3",
        "0,1,2",
        "1,NaN,NaN"
      ],
      "answer": 3,
      "explanation": "map memberi (elemen, indeks, array) ke parseInt. Indeks dipakai sebagai radix: parseInt(\"2\", 1) dan parseInt(\"3\", 2) menghasilkan NaN.",
      "code": "console.log(String(['1', '2', '3'].map(parseInt)));",
      "lang": "javascript"
    },
    {
      "id": "th-js-032",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "9,10,1",
        "10,9,1",
        "1,10,9",
        "1,9,10"
      ],
      "answer": 2,
      "explanation": "sort() tanpa pembanding mengurutkan sebagai teks: \"1\" < \"10\" < \"9\". Untuk angka gunakan sort((a, b) => a - b).",
      "code": "console.log([10, 9, 1].sort().join(','));",
      "lang": "javascript"
    },
    {
      "id": "th-js-033",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "{\"a\":null,\"b\":1}",
        "{\"a\":undefined,\"b\":1}",
        "{\"b\":1,\"c\":null}",
        "{\"b\":1}"
      ],
      "answer": 3,
      "explanation": "JSON.stringify membuang properti bernilai undefined atau function pada object.",
      "code": "console.log(JSON.stringify({ a: undefined, b: 1, c: () => 1 }));",
      "lang": "javascript"
    },
    {
      "id": "th-js-034",
      "topic": "JavaScript",
      "difficulty": "Easy",
      "question": "Apa output kode berikut?",
      "options": [
        "undefined",
        "TypeError",
        "null",
        "default"
      ],
      "answer": 3,
      "explanation": "Optional chaining menghentikan akses dan menghasilkan undefined, lalu ?? memberi nilai cadangan.",
      "code": "let user;\nconsole.log(user?.profile?.name ?? 'default');",
      "lang": "javascript"
    },
    {
      "id": "th-js-035",
      "topic": "JavaScript",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "false true",
        "true false",
        "false false",
        "true true"
      ],
      "answer": 1,
      "explanation": "1 < 2 < 3 dievaluasi (1 < 2) < 3 yaitu true < 3 (1 < 3, true). 3 > 2 > 1 adalah (3 > 2) > 1 yaitu 1 > 1, false.",
      "code": "console.log(1 < 2 < 3, 3 > 2 > 1);",
      "lang": "javascript"
    },
    {
      "id": "th-js-036",
      "topic": "JavaScript",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "false false false",
        "false true false",
        "true true true",
        "true false true"
      ],
      "answer": 3,
      "explanation": "Array kosong dan teks \"0\" bersifat truthy. Hanya teks kosong yang falsy.",
      "code": "console.log(Boolean([]), Boolean(''), Boolean('0'));",
      "lang": "javascript"
    },
    {
      "id": "th-js-037",
      "topic": "JavaScript",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "1 b",
        "2 a",
        "1 a",
        "2 b"
      ],
      "answer": 0,
      "explanation": "Key object dikonversi menjadi string, sehingga 1 dan \"1\" adalah key yang sama dan penugasan kedua menimpa yang pertama.",
      "code": "const o = {};\no[1] = 'a';\no['1'] = 'b';\nconsole.log(Object.keys(o).length, o[1]);",
      "lang": "javascript"
    },
    {
      "id": "th-py-001",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Mengapa default argument berupa list kosong (def f(x, items=[])) berbahaya?",
      "options": [
        "List default selalu bersifat immutable",
        "List dibuat ulang di setiap pemanggilan sehingga lambat",
        "List default dibuat sekali saat function didefinisikan dan dipakai bersama oleh semua pemanggilan",
        "Python melarang list sebagai default argument"
      ],
      "answer": 2,
      "explanation": "Gunakan items=None lalu buat list baru di dalam function bila None."
    },
    {
      "id": "th-py-002",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa perbedaan operator is dan == di Python?",
      "options": [
        "is hanya untuk angka",
        "is membandingkan identitas object, == membandingkan nilai",
        "is membandingkan nilai, == membandingkan identitas",
        "Keduanya identik"
      ],
      "answer": 1,
      "explanation": "Gunakan is untuk None (x is None), dan == untuk membandingkan isi."
    },
    {
      "id": "th-py-003",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa perbedaan utama list dan tuple?",
      "options": [
        "List dapat diubah (mutable), tuple tidak dapat diubah (immutable)",
        "Tuple hanya boleh berisi angka",
        "List hanya boleh berisi satu tipe data",
        "Tuple lebih lambat dan memakai lebih banyak memori"
      ],
      "answer": 0,
      "explanation": "Karena immutable dan hashable (bila isinya hashable), tuple bisa dijadikan key dictionary."
    },
    {
      "id": "th-py-004",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Apa dampak GIL (Global Interpreter Lock) pada CPython?",
      "options": [
        "Hanya satu thread yang mengeksekusi bytecode Python pada satu waktu, sehingga thread tidak mempercepat tugas CPU-bound",
        "Variabel global tidak boleh diakses dari thread",
        "Semua operasi I/O otomatis diblokir",
        "Python tidak bisa menjalankan lebih dari satu program sekaligus"
      ],
      "answer": 0,
      "explanation": "Untuk CPU-bound gunakan multiprocessing; untuk I/O-bound threading atau asyncio tetap efektif."
    },
    {
      "id": "th-py-005",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa fungsi decorator di Python?",
      "options": [
        "Mengubah function menjadi class",
        "Membuat function berjalan di thread terpisah",
        "Membungkus function lain untuk menambah perilaku tanpa mengubah kode aslinya",
        "Mendeklarasikan tipe data variabel"
      ],
      "answer": 2,
      "explanation": "Penulisan @nama di atas def adalah gula sintaks untuk f = nama(f). Contoh: @staticmethod, @lru_cache."
    },
    {
      "id": "th-py-006",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa keunggulan generator dibanding membuat list berisi semua nilai?",
      "options": [
        "Generator selalu lebih cepat untuk data kecil",
        "Generator mendukung akses acak lewat indeks",
        "Nilai dihasilkan satu per satu saat diminta sehingga hemat memori",
        "Generator bisa dilewati berkali-kali tanpa membuat ulang"
      ],
      "answer": 2,
      "explanation": "Generator hanya bisa dilewati sekali dan tidak mendukung indexing."
    },
    {
      "id": "th-py-007",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa perbedaan copy.copy dan copy.deepcopy?",
      "options": [
        "deepcopy hanya bekerja pada string",
        "Keduanya sama saja",
        "copy menyalin object tingkat atas saja, deepcopy menyalin juga semua object bersarang",
        "copy lebih dalam daripada deepcopy"
      ],
      "answer": 2,
      "explanation": "Pada salinan dangkal, list di dalam list tetap dibagi bersama dengan aslinya."
    },
    {
      "id": "th-py-008",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa perbedaan list comprehension [x for x in data] dan generator expression (x for x in data)?",
      "options": [
        "List comprehension tidak bisa memakai if",
        "Tidak ada perbedaan",
        "Comprehension langsung membuat list lengkap, generator expression menghitung nilai secara lazy",
        "Generator expression membuat tuple"
      ],
      "answer": 2,
      "explanation": "Gunakan generator expression untuk data besar, misalnya sum(x*x for x in data)."
    },
    {
      "id": "th-py-009",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa fungsi *args dan **kwargs pada definisi function?",
      "options": [
        "*args untuk dict dan **kwargs untuk list",
        "*args menampung argumen posisi ekstra sebagai tuple, **kwargs menampung argumen bernama ekstra sebagai dict",
        "Keduanya membuat argumen wajib diisi",
        "Keduanya untuk pointer ke memori"
      ],
      "answer": 1,
      "explanation": "Nama args dan kwargs hanya konvensi; yang penting adalah tanda * dan **."
    },
    {
      "id": "th-py-010",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Bagaimana Python menentukan urutan pencarian method pada multiple inheritance?",
      "options": [
        "Dengan MRO (Method Resolution Order) berbasis algoritma C3 linearization",
        "Berdasarkan urutan nama class secara alfabet",
        "Secara acak saat runtime",
        "Selalu mencari dari class paling kanan"
      ],
      "answer": 0,
      "explanation": "Urutan bisa dilihat lewat ClassName.__mro__ atau ClassName.mro()."
    },
    {
      "id": "th-py-011",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Sejak Python 3.7, apa jaminan urutan pada dictionary?",
      "options": [
        "Dictionary selalu terurut berdasarkan key",
        "Dictionary terurut berdasarkan value",
        "Dictionary mempertahankan urutan penyisipan key",
        "Urutan key acak tiap kali dijalankan"
      ],
      "answer": 2,
      "explanation": "Sebelum 3.7 hal ini hanya detail implementasi CPython 3.6."
    },
    {
      "id": "th-py-012",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Method apa yang membuat sebuah object bisa dipakai di pernyataan with?",
      "options": [
        "__open__ dan __close__",
        "__start__ dan __stop__",
        "__enter__ dan __exit__",
        "__init__ dan __del__"
      ],
      "answer": 2,
      "explanation": "Context manager memastikan pembersihan (misalnya menutup file) walau terjadi exception."
    },
    {
      "id": "th-py-013",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Kapan blok finally pada try/except dijalankan?",
      "options": [
        "Hanya jika exception tidak ditangkap",
        "Selalu, baik terjadi exception maupun tidak",
        "Hanya jika tidak ada exception",
        "Hanya jika terjadi exception"
      ],
      "answer": 1,
      "explanation": "Cocok untuk membersihkan sumber daya seperti file atau koneksi."
    },
    {
      "id": "th-py-014",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa perbedaan @staticmethod dan @classmethod?",
      "options": [
        "staticmethod menerima cls, classmethod tidak menerima apa pun",
        "classmethod menerima class (cls) sebagai argumen pertama, staticmethod tidak menerima self maupun cls",
        "Keduanya identik",
        "classmethod hanya bisa dipanggil dari instance"
      ],
      "answer": 1,
      "explanation": "classmethod sering dipakai sebagai alternatif constructor, misalnya Tanggal.dari_string(teks)."
    },
    {
      "id": "th-py-015",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa yang dimaksud Python bersifat dynamically typed?",
      "options": [
        "Tipe variabel tidak pernah boleh berubah",
        "Tipe ditentukan pada saat runtime pada nilai, bukan dideklarasikan pada variabel",
        "Variabel harus dideklarasikan dengan tipe",
        "Python tidak punya tipe data"
      ],
      "answer": 1,
      "explanation": "Python juga strongly typed: \"5\" + 5 menghasilkan TypeError, bukan konversi otomatis."
    },
    {
      "id": "th-py-016",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Syarat apa yang harus dipenuhi elemen set atau key dictionary?",
      "options": [
        "Hashable (punya nilai hash yang tetap)",
        "Harus mutable",
        "Harus berupa angka",
        "Harus bertipe string"
      ],
      "answer": 0,
      "explanation": "list dan dict tidak hashable, sedangkan tuple (berisi hashable), str, dan int hashable."
    },
    {
      "id": "th-py-017",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa perbedaan list.sort() dan sorted(list)?",
      "options": [
        "Keduanya mengubah list asli",
        "sort() mengembalikan list baru, sorted() mengubah di tempat",
        "sort() mengubah list di tempat dan mengembalikan None, sorted() mengembalikan list baru",
        "sorted() hanya bekerja pada string"
      ],
      "answer": 2,
      "explanation": "Kesalahan umum: data = data.sort() membuat data menjadi None."
    },
    {
      "id": "th-py-018",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa fungsi if __name__ == \"__main__\": ?",
      "options": [
        "Menjalankan kode saat file diimpor",
        "Menjalankan kode hanya jika file dijalankan langsung, bukan saat diimpor sebagai module",
        "Mendefinisikan function utama bawaan",
        "Mencegah file dijalankan"
      ],
      "answer": 1,
      "explanation": "Berguna untuk memisahkan kode yang bisa dipakai ulang dari kode eksekusi skrip."
    },
    {
      "id": "th-py-019",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Berapa kompleksitas rata-rata operasi \"x in koleksi\" pada list dibandingkan set?",
      "options": [
        "Keduanya O(log n)",
        "list O(n), set O(1)",
        "list O(1), set O(n)",
        "Keduanya O(1)"
      ],
      "answer": 1,
      "explanation": "set memakai hash table. Jika sering mengecek keanggotaan pada data besar, ubah list menjadi set."
    },
    {
      "id": "th-py-020",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Bagaimana CPython mengelola memori objek yang tidak terpakai?",
      "options": [
        "Memori tidak pernah dibebaskan sampai program selesai",
        "Programmer harus memanggil free() secara manual",
        "Hanya dengan garbage collector berkala",
        "Reference counting, dilengkapi garbage collector untuk siklus referensi"
      ],
      "answer": 3,
      "explanation": "Objek dibebaskan saat jumlah referensinya nol; GC siklik menangani referensi melingkar."
    },
    {
      "id": "th-py-021",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Mana yang dianggap False saat dipakai dalam kondisi if di Python?",
      "options": [
        "Hanya None dan 0",
        "Semua string dan list",
        "Hanya False",
        "0, \"\" (teks kosong), [] (list kosong), dan None"
      ],
      "answer": 3,
      "explanation": "Cukup tulis if daftar: untuk mengecek apakah list tidak kosong."
    },
    {
      "id": "th-py-022",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa tujuan virtual environment (venv)?",
      "options": [
        "Mempercepat eksekusi Python",
        "Memisahkan dependensi tiap proyek agar tidak bentrok antar versi paket",
        "Membuat mesin virtual penuh",
        "Mengompilasi Python menjadi file executable"
      ],
      "answer": 1,
      "explanation": "Dibuat dengan python -m venv, lalu paket dipasang dengan pip di dalamnya."
    },
    {
      "id": "th-py-023",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa output kode berikut?",
      "options": [
        "None",
        "False",
        "True",
        "Error"
      ],
      "answer": 1,
      "explanation": "Floating point biner: 0.1 + 0.2 adalah 0.30000000000000004. Gunakan math.isclose untuk membandingkan desimal.",
      "code": "print(0.1 + 0.2 == 0.3)",
      "lang": "python"
    },
    {
      "id": "th-py-024",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "[1]",
        "[[], 2]",
        "[1, 2]",
        "[2]"
      ],
      "answer": 2,
      "explanation": "Default list dibuat sekali dan dibagi antar pemanggilan, sehingga elemen dari pemanggilan pertama tetap ada.",
      "code": "def add(x, items=[]):\n    items.append(x)\n    return items\n\nadd(1)\nprint(add(2))",
      "lang": "python"
    },
    {
      "id": "th-py-025",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "False",
        "True",
        "Error",
        "None"
      ],
      "answer": 0,
      "explanation": "Dua literal list menciptakan dua object berbeda. is membandingkan identitas, bukan isi.",
      "code": "print([1, 2, 3] is [1, 2, 3])",
      "lang": "python"
    },
    {
      "id": "th-py-026",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "[1, 2, 3]",
        "Error",
        "[1, 2]",
        "[3]"
      ],
      "answer": 0,
      "explanation": "b = a tidak menyalin list; keduanya menunjuk object yang sama.",
      "code": "a = [1, 2]\nb = a\nb.append(3)\nprint(a)",
      "lang": "python"
    },
    {
      "id": "th-py-027",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa output kode berikut?",
      "options": [
        "True False",
        "False True",
        "True True",
        "False False"
      ],
      "answer": 1,
      "explanation": "List kosong falsy, sedangkan list berisi elemen (walau elemennya 0) adalah truthy.",
      "code": "print(bool([]), bool([0]))",
      "lang": "python"
    },
    {
      "id": "th-py-028",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "10",
        "5",
        "None",
        "Error"
      ],
      "answer": 0,
      "explanation": "Penugasan di dalam function membuat variabel lokal baru; x global tidak berubah. Gunakan keyword global bila perlu.",
      "code": "x = 10\n\ndef change():\n    x = 5\n\nchange()\nprint(x)",
      "lang": "python"
    },
    {
      "id": "th-py-029",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "[4, 16]",
        "[1, 9]",
        "[0, 4, 16]",
        "[0, 1, 4, 9, 16]"
      ],
      "answer": 2,
      "explanation": "Hanya i genap (0, 2, 4) yang lolos filter, lalu dikuadratkan.",
      "code": "print([i * i for i in range(5) if i % 2 == 0])",
      "lang": "python"
    },
    {
      "id": "th-py-030",
      "topic": "Python",
      "difficulty": "Easy",
      "question": "Apa output kode berikut?",
      "options": [
        "hel olleh",
        "ell hello",
        "ell olleh",
        "hell oll"
      ],
      "answer": 2,
      "explanation": "Slice s[1:4] mengambil indeks 1 sampai 3. s[::-1] membalik string.",
      "code": "s = 'hello'\nprint(s[1:4], s[::-1])",
      "lang": "python"
    },
    {
      "id": "th-py-031",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "['a', 'b', 'c']",
        "['b', 'c', 'A']",
        "['A', 'b', 'c']",
        "['A', 'B', 'C']"
      ],
      "answer": 2,
      "explanation": "Urutan berdasarkan kode karakter: huruf besar (A = 65) mendahului huruf kecil (b = 98).",
      "code": "print(sorted(['b', 'A', 'c']))",
      "lang": "python"
    },
    {
      "id": "th-py-032",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "3 -4 1",
        "3 -3 1",
        "4 -3 -2",
        "3 -4 -2"
      ],
      "answer": 3,
      "explanation": "// membulatkan ke bawah (floor), jadi -7 // 2 = -4. Hasil % mengikuti tanda pembagi: 7 % -3 = -2.",
      "code": "print(7 // 2, -7 // 2, 7 % -3)",
      "lang": "python"
    },
    {
      "id": "th-py-033",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "3 4",
        "2 3",
        "3 3",
        "2 4"
      ],
      "answer": 3,
      "explanation": "round() di Python 3 memakai pembulatan ke genap terdekat (banker's rounding) untuk nilai tepat di tengah.",
      "code": "print(round(2.5), round(3.5))",
      "lang": "python"
    },
    {
      "id": "th-py-034",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "[0, 1, 2]",
        "[0, 0, 0]",
        "[2, 1, 0]",
        "[2, 2, 2]"
      ],
      "answer": 3,
      "explanation": "Lambda menangkap variabel i, bukan nilainya (late binding). Saat dipanggil, i sudah bernilai 2.",
      "code": "funcs = [lambda: i for i in range(3)]\nprint([f() for f in funcs])",
      "lang": "python"
    },
    {
      "id": "th-py-035",
      "topic": "Python",
      "difficulty": "Hard",
      "question": "Apa output kode berikut?",
      "options": [
        "1",
        "3",
        "Error",
        "2"
      ],
      "answer": 0,
      "explanation": "1, 1.0, dan True bernilai sama dan memiliki hash yang sama, sehingga hanya satu yang tersisa di set.",
      "code": "print(len({1, 1.0, True}))",
      "lang": "python"
    },
    {
      "id": "th-py-036",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "[1, 2, 3, 4]",
        "[2]",
        "2",
        "[2, 3, 4]"
      ],
      "answer": 3,
      "explanation": "Tanda * pada unpacking mengumpulkan sisa elemen ke sebuah list.",
      "code": "a, *b = [1, 2, 3, 4]\nprint(b)",
      "lang": "python"
    },
    {
      "id": "th-py-037",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "[1, 2, 3]",
        "(1, 2, 3)",
        "Error",
        "(1, 2, (3,))"
      ],
      "answer": 1,
      "explanation": "Dua tuple digabung dengan + menghasilkan tuple baru. (3,) dengan koma adalah tuple satu elemen.",
      "code": "print((1, 2) + (3,))",
      "lang": "python"
    },
    {
      "id": "th-py-038",
      "topic": "Python",
      "difficulty": "Medium",
      "question": "Apa output kode berikut?",
      "options": [
        "ababab",
        "Error",
        "ab ab ab",
        "ab3"
      ],
      "answer": 0,
      "explanation": "Mengalikan string dengan bilangan bulat mengulang string tersebut.",
      "code": "print(3 * 'ab')",
      "lang": "python"
    },
    {
      "id": "th-oop-001",
      "topic": "OOP & Desain",
      "difficulty": "Easy",
      "question": "Apa inti dari encapsulation?",
      "options": [
        "Menyembunyikan data internal dan hanya membuka akses lewat antarmuka yang terkontrol",
        "Membuat satu method punya banyak bentuk",
        "Memecah program menjadi banyak file",
        "Mewarisi sifat dari class lain"
      ],
      "answer": 0,
      "explanation": "Contoh: saldo rekening hanya diubah lewat method setor() dan tarik() yang memvalidasi aturan."
    },
    {
      "id": "th-oop-002",
      "topic": "OOP & Desain",
      "difficulty": "Easy",
      "question": "Apa yang dimaksud polymorphism?",
      "options": [
        "Satu class mewarisi dua class sekaligus",
        "Menyembunyikan detail implementasi",
        "Membuat object dari class abstrak",
        "Satu antarmuka yang dapat berperilaku berbeda tergantung object sebenarnya"
      ],
      "answer": 3,
      "explanation": "Contoh: memanggil hewan.suara() menghasilkan \"meong\" untuk Kucing dan \"guk\" untuk Anjing."
    },
    {
      "id": "th-oop-003",
      "topic": "OOP & Desain",
      "difficulty": "Medium",
      "question": "Kapan composition lebih tepat daripada inheritance?",
      "options": [
        "Ketika hubungannya \"memiliki\" (has-a), bukan \"adalah\" (is-a)",
        "Ketika ingin menghindari penggunaan object",
        "Ketika class induk bersifat abstrak",
        "Ketika class turunan perlu memakai semua method induk"
      ],
      "answer": 0,
      "explanation": "Mobil memiliki mesin (composition), bukan mobil adalah mesin. Composition lebih fleksibel dan longgar keterikatannya."
    },
    {
      "id": "th-oop-004",
      "topic": "OOP & Desain",
      "difficulty": "Medium",
      "question": "Apa arti Single Responsibility Principle (SRP)?",
      "options": [
        "Satu function hanya boleh dipanggil sekali",
        "Sebuah class sebaiknya hanya punya satu alasan untuk berubah",
        "Sebuah class hanya boleh punya satu method",
        "Sebuah project hanya boleh punya satu class"
      ],
      "answer": 1,
      "explanation": "Class yang menghitung, mencetak, dan mengirim email sekaligus punya tiga alasan untuk berubah, sebaiknya dipecah."
    },
    {
      "id": "th-oop-005",
      "topic": "OOP & Desain",
      "difficulty": "Medium",
      "question": "Prinsip Open/Closed berarti kode sebaiknya...",
      "options": [
        "Terbuka untuk modifikasi, tertutup untuk perluasan",
        "Selalu ditulis ulang saat ada fitur baru",
        "Terbuka untuk perluasan, tertutup untuk modifikasi",
        "Tidak boleh memakai pewarisan"
      ],
      "answer": 2,
      "explanation": "Menambah jenis diskon baru cukup dengan membuat class baru tanpa mengubah kode yang sudah berjalan."
    },
    {
      "id": "th-oop-006",
      "topic": "OOP & Desain",
      "difficulty": "Hard",
      "question": "Class Penguin mewarisi Burung yang punya method terbang() lalu melempar error saat terbang() dipanggil. Prinsip apa yang dilanggar?",
      "options": [
        "Liskov Substitution Principle",
        "Dependency Inversion Principle",
        "Interface Segregation Principle",
        "Single Responsibility Principle"
      ],
      "answer": 0,
      "explanation": "Class turunan harus bisa menggantikan induknya tanpa merusak perilaku program yang memakainya."
    },
    {
      "id": "th-oop-007",
      "topic": "OOP & Desain",
      "difficulty": "Medium",
      "question": "Apa itu dependency injection?",
      "options": [
        "Menyalin dependensi ke dalam class",
        "Memberikan dependensi dari luar (lewat constructor atau parameter) alih-alih membuatnya di dalam class",
        "Menyuntikkan data ke database",
        "Menginstal paket pihak ketiga otomatis"
      ],
      "answer": 1,
      "explanation": "Membuat kode lebih mudah diuji karena dependensi bisa diganti dengan versi tiruan (mock)."
    },
    {
      "id": "th-oop-008",
      "topic": "OOP & Desain",
      "difficulty": "Easy",
      "question": "Apa ciri utama sebuah class abstrak?",
      "options": [
        "Tidak boleh memiliki atribut",
        "Otomatis dibuat sebagai singleton",
        "Tidak dapat dibuat object-nya secara langsung dan dapat mewajibkan class turunan mengimplementasikan method tertentu",
        "Hanya bisa memiliki method statis"
      ],
      "answer": 2,
      "explanation": "Berguna untuk mendefinisikan kontrak yang harus dipenuhi class turunan."
    },
    {
      "id": "th-oop-009",
      "topic": "OOP & Desain",
      "difficulty": "Medium",
      "question": "Apa yang dijamin oleh pola Singleton, dan apa kelemahan umumnya?",
      "options": [
        "Instance otomatis thread-safe; tanpa kelemahan",
        "Setiap pemanggilan membuat instance baru; kelemahannya boros memori",
        "Class tidak dapat diwariskan; kelemahannya sulit dibaca",
        "Hanya ada satu instance dengan titik akses global; kelemahannya menyulitkan pengujian dan menciptakan state global tersembunyi"
      ],
      "answer": 3,
      "explanation": "Dependency injection sering dipakai sebagai alternatif agar lebih mudah diuji."
    },
    {
      "id": "th-oop-010",
      "topic": "OOP & Desain",
      "difficulty": "Medium",
      "question": "Apa tujuan pola Factory?",
      "options": [
        "Menghapus object yang tidak terpakai",
        "Membuat object tidak dapat diubah",
        "Memusatkan pembuatan object sehingga kode pemanggil tidak bergantung pada class konkret",
        "Menyalin object yang sudah ada"
      ],
      "answer": 2,
      "explanation": "Contoh: PembayaranFactory.buat(\"transfer\") mengembalikan object yang sesuai tanpa pemanggil tahu class-nya."
    },
    {
      "id": "th-oop-011",
      "topic": "OOP & Desain",
      "difficulty": "Medium",
      "question": "Pada pola Observer, apa yang terjadi saat state subject berubah?",
      "options": [
        "Observer harus terus-menerus mengecek (polling)",
        "Hanya observer pertama yang diberi tahu",
        "Semua observer yang terdaftar diberi tahu otomatis",
        "Subject menghapus semua observer"
      ],
      "answer": 2,
      "explanation": "Dipakai pada sistem event, misalnya listener tombol atau langganan notifikasi."
    },
    {
      "id": "th-oop-012",
      "topic": "OOP & Desain",
      "difficulty": "Easy",
      "question": "Apa arti singkatan YAGNI?",
      "options": [
        "You Aren't Gonna Need It: jangan menulis fitur yang belum dibutuhkan",
        "Yet Another Good Naming Idea: cari nama yang bagus",
        "Your App Gets Nothing Important: aplikasi tanpa fitur penting",
        "You Always Get New Ideas: selalu cari ide baru"
      ],
      "answer": 0,
      "explanation": "Menghindari kompleksitas berlebih karena membangun sesuatu \"untuk jaga-jaga\"."
    },
    {
      "id": "th-oop-013",
      "topic": "OOP & Desain",
      "difficulty": "Hard",
      "question": "Desain yang baik umumnya memiliki...",
      "options": [
        "Coupling rendah dan cohesion rendah",
        "Coupling rendah (ketergantungan antar modul sedikit) dan cohesion tinggi (isi satu modul saling berkaitan)",
        "Coupling tinggi dan cohesion rendah",
        "Coupling tinggi dan cohesion tinggi"
      ],
      "answer": 1,
      "explanation": "Modul yang fokus dan mandiri lebih mudah diubah, diuji, dan dipakai ulang."
    },
    {
      "id": "th-dsa-001",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Beginner",
      "question": "Struktur data yang paling cocok untuk fitur undo adalah...",
      "options": [
        "Stack (LIFO)",
        "Binary search tree",
        "Queue (FIFO)",
        "Hash table"
      ],
      "answer": 0,
      "explanation": "Perubahan terakhir yang dilakukan adalah yang pertama dibatalkan, sesuai prinsip Last In, First Out."
    },
    {
      "id": "th-dsa-002",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Easy",
      "question": "Struktur data apa yang biasa dipakai untuk BFS?",
      "options": [
        "Stack",
        "Heap",
        "Queue",
        "Hash set saja"
      ],
      "answer": 2,
      "explanation": "Queue memastikan node diproses per level. DFS biasanya memakai stack atau rekursi."
    },
    {
      "id": "th-dsa-003",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Bagaimana hash table menangani collision?",
      "options": [
        "Dengan menolak data baru",
        "Dengan chaining (daftar di tiap slot) atau open addressing (mencari slot kosong lain)",
        "Dengan menimpa data lama",
        "Dengan mengurutkan seluruh tabel"
      ],
      "answer": 1,
      "explanation": "Jika terlalu banyak collision, performa bisa turun dari O(1) menjadi O(n)."
    },
    {
      "id": "th-dsa-004",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Berapa kompleksitas pencarian pada BST yang tidak seimbang dan berbentuk miring seperti linked list?",
      "options": [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ],
      "answer": 1,
      "explanation": "BST seimbang memberi O(log n). Karena itu ada varian yang menyeimbangkan diri seperti AVL dan Red-Black tree."
    },
    {
      "id": "th-dsa-005",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Berapa kompleksitas operasi push atau pop pada binary heap berukuran n?",
      "options": [
        "O(n log n)",
        "O(1)",
        "O(log n)",
        "O(n)"
      ],
      "answer": 2,
      "explanation": "Elemen naik atau turun paling banyak setinggi pohon, yaitu sekitar log n tingkat."
    },
    {
      "id": "th-dsa-006",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Easy",
      "question": "Syarat utama agar binary search dapat dipakai pada array adalah...",
      "options": [
        "Array tidak berisi duplikat",
        "Array hanya berisi bilangan bulat",
        "Panjang array berupa pangkat dua",
        "Array sudah terurut"
      ],
      "answer": 3,
      "explanation": "Tanpa urutan, membuang separuh data tidak bisa dibenarkan."
    },
    {
      "id": "th-dsa-007",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Mana pernyataan yang benar tentang merge sort?",
      "options": [
        "O(n^2) pada kasus terburuk dan in-place",
        "O(n) pada data terurut dan tidak stabil",
        "O(log n) dan tidak butuh memori tambahan",
        "Kompleksitas O(n log n) pada semua kasus, stabil, tetapi butuh memori tambahan O(n)"
      ],
      "answer": 3,
      "explanation": "Merge sort membagi dua dan menggabungkan hasil terurut, sehingga waktunya konsisten."
    },
    {
      "id": "th-dsa-008",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Kapan quick sort mencapai kasus terburuk O(n^2)?",
      "options": [
        "Ketika datanya acak",
        "Ketika pivot selalu elemen terkecil atau terbesar, misalnya data terurut dengan pivot elemen pertama",
        "Ketika data berukuran genap",
        "Ketika semua elemen unik"
      ],
      "answer": 1,
      "explanation": "Pivot acak atau median-of-three menghindari kasus ini pada praktiknya."
    },
    {
      "id": "th-dsa-009",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Hard",
      "question": "Mengapa algoritma Dijkstra tidak cocok untuk graph dengan edge bobot negatif?",
      "options": [
        "Karena Dijkstra hanya menghitung jumlah edge",
        "Karena Dijkstra hanya bekerja pada graph tak berarah",
        "Karena bobot negatif membuat graph menjadi siklik",
        "Karena asumsi bahwa jarak yang sudah diproses sudah final bisa menjadi salah"
      ],
      "answer": 3,
      "explanation": "Untuk bobot negatif gunakan Bellman-Ford yang juga bisa mendeteksi siklus negatif."
    },
    {
      "id": "th-dsa-010",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Dua ciri masalah yang cocok diselesaikan dengan dynamic programming adalah...",
      "options": [
        "Input berukuran kecil dan memori besar",
        "Graph berarah dan tidak bersiklus",
        "Overlapping subproblems dan optimal substructure",
        "Data terurut dan nilai unik"
      ],
      "answer": 2,
      "explanation": "Submasalah yang sama muncul berulang (bisa disimpan), dan solusi optimal tersusun dari solusi optimal submasalahnya."
    },
    {
      "id": "th-dsa-011",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Apa beda memoization dan tabulation?",
      "options": [
        "Memoization bottom-up, tabulation top-down",
        "Memoization top-down dengan rekursi dan cache, tabulation bottom-up dengan mengisi tabel secara iteratif",
        "Keduanya sama persis",
        "Memoization hanya untuk string"
      ],
      "answer": 1,
      "explanation": "Hasil keduanya sama; pilih sesuai kenyamanan dan kebutuhan optimasi memori."
    },
    {
      "id": "th-dsa-012",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Easy",
      "question": "Dua loop for bersarang yang masing-masing berjalan n kali memiliki kompleksitas...",
      "options": [
        "O(n^2)",
        "O(n)",
        "O(log n)",
        "O(2n)"
      ],
      "answer": 0,
      "explanation": "Loop dalam dikerjakan n kali untuk setiap putaran loop luar, sehingga n x n langkah."
    },
    {
      "id": "th-dsa-013",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Hard",
      "question": "Mengapa operasi append pada dynamic array (list Python / array JavaScript) disebut O(1) amortized?",
      "options": [
        "Karena array tidak pernah dibesarkan",
        "Karena append selalu tepat 1 langkah",
        "Karena memori dialokasikan di awal sepenuhnya",
        "Pembesaran kapasitas yang mahal jarang terjadi, sehingga biaya rata-ratanya per operasi tetap konstan"
      ],
      "answer": 3,
      "explanation": "Kapasitas biasanya berlipat dua saat penuh, sehingga total salinan seluruhnya sekitar n untuk n operasi."
    },
    {
      "id": "th-dsa-014",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Easy",
      "question": "Keunggulan linked list dibanding array biasa adalah...",
      "options": [
        "Menyisipkan atau menghapus di depan cukup O(1) tanpa menggeser elemen lain",
        "Pencarian lebih cepat",
        "Akses lewat indeks O(1)",
        "Memakai memori lebih sedikit per elemen"
      ],
      "answer": 0,
      "explanation": "Kelemahannya: akses berdasarkan posisi harus berjalan dari head, yaitu O(n)."
    },
    {
      "id": "th-dsa-015",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Struktur data yang cocok untuk fitur autocomplete berdasarkan awalan kata adalah...",
      "options": [
        "Stack",
        "Queue",
        "Trie (prefix tree)",
        "Max heap"
      ],
      "answer": 2,
      "explanation": "Trie menyimpan karakter per tingkat sehingga semua kata berawalan tertentu mudah ditemukan."
    },
    {
      "id": "th-dsa-016",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Topological sort hanya dapat dilakukan pada graph berjenis...",
      "options": [
        "Graph berbobot negatif",
        "Graph tak berarah apa pun",
        "DAG (directed acyclic graph)",
        "Graph yang lengkap"
      ],
      "answer": 2,
      "explanation": "Jika ada siklus, tidak ada urutan yang memenuhi semua ketergantungan. Contoh pemakaian: urutan mengambil mata kuliah."
    },
    {
      "id": "th-dsa-017",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Hard",
      "question": "Fungsi rekursif yang memanggil dirinya sedalam n tingkat memakai ruang tambahan sebesar...",
      "options": [
        "O(1)",
        "O(n) pada call stack",
        "O(log n) selalu",
        "O(n^2)"
      ],
      "answer": 1,
      "explanation": "Tiap pemanggilan menyimpan frame di call stack. Rekursi terlalu dalam dapat menyebabkan stack overflow."
    },
    {
      "id": "th-dsa-018",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Hard",
      "question": "Berapa batas bawah teoretis untuk sorting berbasis perbandingan pada kasus umum?",
      "options": [
        "Omega(n)",
        "Omega(1)",
        "Omega(n log n)",
        "Omega(n^2)"
      ],
      "answer": 2,
      "explanation": "Ada n! kemungkinan urutan, dan tiap perbandingan paling banyak membagi dua kemungkinan sehingga butuh sekitar log(n!) = n log n perbandingan."
    },
    {
      "id": "th-dsa-019",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Medium",
      "question": "Berapa kompleksitas waktu operasi lookup pada hash table yang baik?",
      "options": [
        "Selalu O(1)",
        "Rata-rata O(1), kasus terburuk O(n)",
        "Selalu O(log n)",
        "Rata-rata O(n)"
      ],
      "answer": 1,
      "explanation": "Kasus terburuk terjadi bila semua key bertabrakan pada slot yang sama."
    },
    {
      "id": "th-dsa-020",
      "topic": "Struktur Data & Algoritma",
      "difficulty": "Easy",
      "question": "Urutan kompleksitas dari yang paling cepat ke paling lambat untuk n besar adalah...",
      "options": [
        "O(n), O(1), O(log n), O(n^2), O(n log n), O(2^n)",
        "O(log n), O(1), O(n log n), O(n), O(2^n), O(n^2)",
        "O(1), O(n), O(log n), O(n^2), O(n log n), O(2^n)",
        "O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n)"
      ],
      "answer": 3,
      "explanation": "Hafalkan urutan ini; sangat sering ditanyakan saat wawancara."
    },
    {
      "id": "th-sql-001",
      "topic": "SQL & Database",
      "difficulty": "Easy",
      "question": "Apa perbedaan INNER JOIN dan LEFT JOIN?",
      "options": [
        "INNER JOIN mempertahankan semua baris tabel kiri",
        "INNER JOIN hanya baris yang cocok di kedua tabel, LEFT JOIN mempertahankan semua baris tabel kiri",
        "LEFT JOIN hanya baris yang cocok",
        "Tidak ada perbedaan hasil"
      ],
      "answer": 1,
      "explanation": "Baris kiri tanpa pasangan muncul pada LEFT JOIN dengan kolom tabel kanan berisi NULL."
    },
    {
      "id": "th-sql-002",
      "topic": "SQL & Database",
      "difficulty": "Easy",
      "question": "Apa perbedaan WHERE dan HAVING?",
      "options": [
        "WHERE untuk kelompok dan HAVING untuk baris",
        "WHERE menyaring baris sebelum pengelompokan, HAVING menyaring kelompok setelah agregasi",
        "Keduanya selalu bisa dipakai bergantian",
        "HAVING hanya untuk teks"
      ],
      "answer": 1,
      "explanation": "WHERE tidak boleh memakai fungsi agregat seperti COUNT atau SUM; HAVING boleh."
    },
    {
      "id": "th-sql-003",
      "topic": "SQL & Database",
      "difficulty": "Easy",
      "question": "Sifat apa yang harus dimiliki primary key?",
      "options": [
        "Harus selalu bertipe teks",
        "Boleh duplikat tetapi tidak boleh NULL",
        "Boleh NULL tetapi harus unik",
        "Unik dan tidak boleh NULL"
      ],
      "answer": 3,
      "explanation": "Primary key mengenali setiap baris secara tunggal."
    },
    {
      "id": "th-sql-004",
      "topic": "SQL & Database",
      "difficulty": "Easy",
      "question": "Apa fungsi foreign key?",
      "options": [
        "Mempercepat semua query secara otomatis",
        "Menghubungkan sebuah kolom ke primary key tabel lain dan menjaga integritas referensi",
        "Mengenkripsi data kolom",
        "Menggabungkan dua tabel menjadi satu"
      ],
      "answer": 1,
      "explanation": "Database dapat menolak baris yang merujuk ke data induk yang tidak ada."
    },
    {
      "id": "th-sql-005",
      "topic": "SQL & Database",
      "difficulty": "Medium",
      "question": "Apa konsekuensi menambah index pada sebuah kolom?",
      "options": [
        "Semua operasi menjadi lebih cepat",
        "Penulisan lebih cepat, pembacaan lebih lambat",
        "Hanya menambah ukuran tanpa dampak lain",
        "Pembacaan (SELECT) lebih cepat, tetapi penulisan (INSERT/UPDATE/DELETE) lebih lambat dan memakan ruang"
      ],
      "answer": 3,
      "explanation": "Buat index pada kolom yang sering dipakai di WHERE, JOIN, atau ORDER BY."
    },
    {
      "id": "th-sql-006",
      "topic": "SQL & Database",
      "difficulty": "Medium",
      "question": "Pada ACID, huruf I (Isolation) berarti...",
      "options": [
        "Data selalu memenuhi aturan skema",
        "Transaksi yang berjalan bersamaan tidak saling mengganggu hasilnya",
        "Transaksi dikerjakan semua atau tidak sama sekali",
        "Data tersimpan permanen setelah commit"
      ],
      "answer": 1,
      "explanation": "Atomicity: semua atau tidak sama sekali. Durability: permanen setelah commit. Consistency: aturan skema terjaga."
    },
    {
      "id": "th-sql-007",
      "topic": "SQL & Database",
      "difficulty": "Hard",
      "question": "Syarat Third Normal Form (3NF) adalah...",
      "options": [
        "Setiap tabel hanya punya satu kolom",
        "Sudah 2NF dan tidak ada kolom non-key yang bergantung pada kolom non-key lain",
        "Tidak ada foreign key sama sekali",
        "Semua kolom berupa primary key"
      ],
      "answer": 1,
      "explanation": "Contoh pelanggaran: tabel menyimpan kode_pos dan kota, padahal kota ditentukan oleh kode_pos."
    },
    {
      "id": "th-sql-008",
      "topic": "SQL & Database",
      "difficulty": "Medium",
      "question": "Apa perbedaan DELETE, TRUNCATE, dan DROP TABLE?",
      "options": [
        "Ketiganya sama saja",
        "DELETE menghapus tabel, DROP menghapus baris",
        "TRUNCATE hanya menghapus kolom",
        "DELETE menghapus baris (bisa dengan WHERE), TRUNCATE mengosongkan semua baris, DROP menghapus tabel beserta strukturnya"
      ],
      "answer": 3,
      "explanation": "DROP TABLE menghilangkan tabel sepenuhnya; TRUNCATE mempertahankan struktur tabel."
    },
    {
      "id": "th-sql-009",
      "topic": "SQL & Database",
      "difficulty": "Easy",
      "question": "Apa beda UNION dan UNION ALL?",
      "options": [
        "Tidak ada perbedaan",
        "UNION menggabungkan kolom, UNION ALL menggabungkan baris",
        "UNION mempertahankan duplikat, UNION ALL menghapusnya",
        "UNION menghapus baris duplikat, UNION ALL mempertahankan semuanya (biasanya lebih cepat)"
      ],
      "answer": 3,
      "explanation": "UNION ALL tidak perlu mencari duplikat sehingga lebih ringan."
    },
    {
      "id": "th-sql-010",
      "topic": "SQL & Database",
      "difficulty": "Medium",
      "question": "Bagaimana cara yang benar untuk memfilter nilai kosong (NULL)?",
      "options": [
        "WHERE kolom = \"\"",
        "WHERE kolom = NULL",
        "WHERE kolom IS NULL",
        "WHERE kolom == NULL"
      ],
      "answer": 2,
      "explanation": "Perbandingan apa pun dengan NULL memakai = hasilnya tidak diketahui (bukan true), sehingga tidak ada baris yang cocok."
    },
    {
      "id": "th-sql-011",
      "topic": "SQL & Database",
      "difficulty": "Medium",
      "question": "Apa perbedaan COUNT(*) dan COUNT(kolom)?",
      "options": [
        "Keduanya selalu sama",
        "COUNT(*) menghitung semua baris, COUNT(kolom) hanya yang kolomnya bukan NULL",
        "COUNT(kolom) menghitung nilai unik",
        "COUNT(*) mengabaikan baris NULL"
      ],
      "answer": 1,
      "explanation": "Contoh: 10 pelanggan dengan 3 email kosong: COUNT(*) = 10, COUNT(email) = 7."
    },
    {
      "id": "th-sql-012",
      "topic": "SQL & Database",
      "difficulty": "Hard",
      "question": "Apa perbedaan utama window function dibanding GROUP BY?",
      "options": [
        "Window function menghitung agregat tanpa menggabungkan baris, sehingga setiap baris asli tetap tampil",
        "Window function hanya bisa dipakai di UPDATE",
        "Window function menggabungkan baris seperti GROUP BY",
        "Window function tidak boleh memakai ORDER BY"
      ],
      "answer": 0,
      "explanation": "Cocok untuk peringkat, total berjalan, dan membandingkan dengan baris sebelumnya (LAG)."
    },
    {
      "id": "th-sql-013",
      "topic": "SQL & Database",
      "difficulty": "Hard",
      "question": "Apa beda ROW_NUMBER, RANK, dan DENSE_RANK untuk nilai yang kembar?",
      "options": [
        "DENSE_RANK selalu melompat",
        "RANK tidak pernah memberi nomor sama",
        "ROW_NUMBER tetap unik berurutan, RANK memberi nomor sama lalu melompat, DENSE_RANK memberi nomor sama tanpa melompat",
        "Ketiganya menghasilkan nomor yang sama persis"
      ],
      "answer": 2,
      "explanation": "Untuk nilai 100, 100, 90: RANK = 1, 1, 3 dan DENSE_RANK = 1, 1, 2."
    },
    {
      "id": "th-sql-014",
      "topic": "SQL & Database",
      "difficulty": "Hard",
      "question": "Apa itu dirty read pada transaksi?",
      "options": [
        "Membaca perubahan dari transaksi lain yang belum di-commit",
        "Membaca data yang sudah dihapus permanen",
        "Membaca data dengan format salah",
        "Membaca data yang terenkripsi"
      ],
      "answer": 0,
      "explanation": "Level isolasi READ COMMITTED atau yang lebih tinggi mencegahnya."
    },
    {
      "id": "th-sql-015",
      "topic": "SQL & Database",
      "difficulty": "Hard",
      "question": "Apa yang dimaksud masalah N+1 query?",
      "options": [
        "Satu query mengambil daftar, lalu N query tambahan dijalankan satu per satu untuk tiap baris",
        "Join yang menghasilkan baris ganda",
        "Query yang menghasilkan N+1 kolom",
        "Index yang ditambah N+1 kali"
      ],
      "answer": 0,
      "explanation": "Diatasi dengan JOIN atau mengambil data terkait sekaligus (eager loading / IN)."
    },
    {
      "id": "th-sql-016",
      "topic": "SQL & Database",
      "difficulty": "Medium",
      "question": "Cara paling efektif mencegah SQL injection adalah...",
      "options": [
        "Memakai huruf besar untuk semua query",
        "Menyembunyikan pesan error database",
        "Memakai parameterized query (prepared statement), bukan menyambung string input langsung",
        "Mengganti tanda kutip pada input secara manual saja"
      ],
      "answer": 2,
      "explanation": "Parameter dikirim terpisah dari teks SQL sehingga tidak pernah dieksekusi sebagai perintah."
    },
    {
      "id": "th-sql-017",
      "topic": "SQL & Database",
      "difficulty": "Medium",
      "question": "Apa kegunaan EXPLAIN (atau EXPLAIN QUERY PLAN)?",
      "options": [
        "Menjelaskan sintaks SQL dalam bahasa manusia",
        "Menjalankan query dan menghapus hasilnya",
        "Menampilkan rencana eksekusi query, misalnya apakah index dipakai atau tabel dipindai penuh",
        "Mengoptimasi tabel secara otomatis"
      ],
      "answer": 2,
      "explanation": "Dipakai untuk menemukan query lambat sebelum mengoptimasinya."
    },
    {
      "id": "th-sql-018",
      "topic": "SQL & Database",
      "difficulty": "Medium",
      "question": "Keunggulan CTE (WITH) dibanding subquery bertingkat adalah...",
      "options": [
        "Selalu lebih cepat daripada subquery",
        "Hasilnya tersimpan permanen sebagai tabel",
        "Lebih terbaca karena langkah disusun berurutan, dan mendukung rekursi",
        "Bisa dipakai di banyak query sekaligus"
      ],
      "answer": 2,
      "explanation": "CTE hanya hidup selama satu query. Kecepatan bergantung pada optimizer."
    },
    {
      "id": "th-web-001",
      "topic": "Web & Engineering",
      "difficulty": "Easy",
      "question": "Apa arti method HTTP GET bersifat idempotent dan safe?",
      "options": [
        "Pemanggilan berulang memberi hasil sama dan tidak mengubah state di server",
        "GET selalu mengenkripsi data",
        "GET boleh mengubah data di server",
        "GET hanya boleh dipanggil sekali"
      ],
      "answer": 0,
      "explanation": "Karena itu GET cocok untuk membaca data dan aman untuk di-cache."
    },
    {
      "id": "th-web-002",
      "topic": "Web & Engineering",
      "difficulty": "Easy",
      "question": "Apa arti kode status HTTP 404?",
      "options": [
        "Permintaan berhasil dibuat",
        "Server mengalami error internal",
        "Akses ditolak karena tidak punya izin",
        "Resource yang diminta tidak ditemukan"
      ],
      "answer": 3,
      "explanation": "Ingat: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Internal Server Error."
    },
    {
      "id": "th-web-003",
      "topic": "Web & Engineering",
      "difficulty": "Medium",
      "question": "Apa beda status 401 Unauthorized dan 403 Forbidden?",
      "options": [
        "401: server error, 403: resource tidak ada",
        "401: belum terautentikasi (belum login), 403: sudah dikenali tetapi tidak punya izin",
        "401: tidak punya izin, 403: belum login",
        "Keduanya identik"
      ],
      "answer": 1,
      "explanation": "Contoh: pengguna biasa membuka halaman admin mendapat 403; membuka API tanpa token mendapat 401."
    },
    {
      "id": "th-web-004",
      "topic": "Web & Engineering",
      "difficulty": "Medium",
      "question": "Apa arti REST API bersifat stateless?",
      "options": [
        "Server tidak pernah menyimpan data apa pun",
        "Setiap request membawa semua informasi yang dibutuhkan; server tidak menyimpan sesi klien di antara request",
        "Klien tidak boleh mengirim data",
        "API tidak punya database"
      ],
      "answer": 1,
      "explanation": "Memudahkan penskalaan karena request mana pun bisa dilayani server mana pun."
    },
    {
      "id": "th-web-005",
      "topic": "Web & Engineering",
      "difficulty": "Medium",
      "question": "Apa fungsi CORS?",
      "options": [
        "Mencegah SQL injection",
        "Kebijakan browser yang mengatur apakah halaman dari satu origin boleh meminta resource dari origin lain",
        "Mempercepat pemuatan gambar",
        "Mengenkripsi lalu lintas HTTP"
      ],
      "answer": 1,
      "explanation": "Server mengizinkannya lewat header seperti Access-Control-Allow-Origin."
    },
    {
      "id": "th-web-006",
      "topic": "Web & Engineering",
      "difficulty": "Medium",
      "question": "Apa perbedaan cookie dan localStorage?",
      "options": [
        "Cookie hanya bisa menyimpan angka",
        "Keduanya otomatis terenkripsi",
        "localStorage dikirim otomatis ke server, cookie tidak",
        "Cookie ikut terkirim otomatis pada setiap request ke domain-nya, localStorage hanya diakses oleh JavaScript di sisi klien"
      ],
      "answer": 3,
      "explanation": "Karena itu jangan menyimpan data sensitif di localStorage yang bisa dibaca oleh skrip berbahaya (XSS)."
    },
    {
      "id": "th-web-007",
      "topic": "Web & Engineering",
      "difficulty": "Medium",
      "question": "Apa beda git merge dan git rebase?",
      "options": [
        "merge menghapus riwayat, rebase mempertahankannya",
        "merge menggabungkan dengan commit penggabungan dan mempertahankan riwayat, rebase memindahkan commit ke atas cabang target sehingga riwayat lurus",
        "rebase hanya untuk menghapus branch",
        "Keduanya identik"
      ],
      "answer": 1,
      "explanation": "Jangan rebase branch yang sudah dibagikan ke orang lain karena mengubah riwayat commit."
    },
    {
      "id": "th-web-008",
      "topic": "Web & Engineering",
      "difficulty": "Easy",
      "question": "Apa beda unit test dan integration test?",
      "options": [
        "Unit test menguji seluruh aplikasi di browser",
        "Unit test menguji bagian kecil secara terpisah, integration test menguji beberapa komponen bekerja bersama",
        "Keduanya sama saja",
        "Integration test hanya menguji satu function"
      ],
      "answer": 1,
      "explanation": "Piramida pengujian: banyak unit test yang cepat, lebih sedikit integration test, dan sedikit end-to-end test."
    },
    {
      "id": "th-web-009",
      "topic": "Web & Engineering",
      "difficulty": "Easy",
      "question": "Apa yang dilakukan HTTPS dibanding HTTP?",
      "options": [
        "Menyimpan password di browser",
        "Mempercepat respon server",
        "Mengenkripsi komunikasi antara klien dan server dengan TLS",
        "Mencegah semua serangan web"
      ],
      "answer": 2,
      "explanation": "Menjaga kerahasiaan dan keutuhan data saat melintasi jaringan, serta memverifikasi identitas server."
    },
    {
      "id": "th-web-010",
      "topic": "Web & Engineering",
      "difficulty": "Hard",
      "question": "Apa yang perlu diingat tentang payload sebuah JWT?",
      "options": [
        "Payload otomatis terenkripsi sehingga aman untuk menyimpan password",
        "Payload hanya bisa dibaca server",
        "Payload hanya ditandatangani, bukan dienkripsi, sehingga bisa dibaca siapa pun yang memegang token",
        "Payload tidak bisa diubah oleh siapa pun, bahkan tidak oleh server"
      ],
      "answer": 2,
      "explanation": "Jangan menaruh data rahasia di JWT. Tanda tangan hanya menjamin payload tidak diubah."
    },
    {
      "id": "th-web-011",
      "topic": "Web & Engineering",
      "difficulty": "Hard",
      "question": "Apa itu race condition?",
      "options": [
        "Balapan kecepatan antar algoritma",
        "Hasil program bergantung pada urutan eksekusi proses atau thread yang tidak terkontrol saat mengakses data bersama",
        "Error karena function dipanggil terlalu cepat",
        "Kegagalan koneksi jaringan"
      ],
      "answer": 1,
      "explanation": "Contoh: dua request sama-sama membaca saldo 100 lalu masing-masing menulis hasil, sehingga satu pembaruan hilang. Diatasi dengan lock atau transaksi."
    },
    {
      "id": "th-web-012",
      "topic": "Web & Engineering",
      "difficulty": "Medium",
      "question": "Apa perbedaan PUT dan PATCH pada REST API?",
      "options": [
        "PUT mengganti seluruh resource, PATCH hanya mengubah sebagian field",
        "PATCH mengganti seluruh resource, PUT hanya sebagian",
        "Keduanya hanya untuk membaca data",
        "PUT untuk menghapus, PATCH untuk membuat"
      ],
      "answer": 0,
      "explanation": "PUT bersifat idempotent: mengirim representasi lengkap yang sama berulang kali menghasilkan keadaan akhir yang sama."
    },
    {
      "id": "th-web-013",
      "topic": "Web & Engineering",
      "difficulty": "Medium",
      "question": "Apa tujuan utama caching?",
      "options": [
        "Menambah keamanan data",
        "Membuat data selalu paling baru",
        "Mengurangi latensi dan beban server dengan menyimpan hasil yang sering diminta",
        "Menghilangkan kebutuhan database"
      ],
      "answer": 2,
      "explanation": "Tantangannya adalah invalidasi cache agar data yang disajikan tidak kedaluwarsa."
    }
  ]
