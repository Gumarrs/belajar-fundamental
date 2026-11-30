import type { SqlChallenge } from '../../types'

export const sqlChallenges: SqlChallenge[] = [
  {
    id: 'sql-high-salary', title: 'Gaji di Atas 15 Juta', difficulty: 'Beginner', ordered: true,
    description: 'Tampilkan name dan salary karyawan dengan salary di atas 15000000, urut dari gaji tertinggi.',
    hint: 'WHERE lalu ORDER BY ... DESC.',
    solution: 'SELECT name, salary FROM employees WHERE salary > 15000000 ORDER BY salary DESC;'
  },
  {
    id: 'sql-count-per-department', title: 'Jumlah Karyawan per Department', difficulty: 'Easy', ordered: false,
    description: 'Tampilkan nama department dan jumlah karyawannya (kolom: name, total). Sertakan department tanpa karyawan dengan total 0.',
    hint: 'LEFT JOIN dari departments, COUNT kolom milik employees.',
    solution: 'SELECT d.name, COUNT(e.id) AS total FROM departments d LEFT JOIN employees e ON e.department_id = d.id GROUP BY d.id;'
  },
  {
    id: 'sql-never-ordered', title: 'Pelanggan Tanpa Pesanan', difficulty: 'Easy', ordered: false,
    description: 'Tampilkan name pelanggan yang belum pernah memesan.',
    hint: 'LEFT JOIN lalu saring IS NULL.',
    solution: 'SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;'
  },
  {
    id: 'sql-revenue-per-category', title: 'Pendapatan per Kategori', difficulty: 'Medium', ordered: true,
    description: 'Tampilkan category dan total pendapatan (price * quantity), urut dari yang terbesar.',
    hint: 'JOIN orders dengan products lalu GROUP BY category.',
    solution: 'SELECT p.category, SUM(p.price * o.quantity) AS revenue FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.category ORDER BY revenue DESC;'
  },
  {
    id: 'sql-second-highest', title: 'Gaji Tertinggi Kedua', difficulty: 'Medium', ordered: true,
    description: 'Tampilkan satu nilai: gaji tertinggi kedua.',
    hint: 'Cari MAX yang lebih kecil dari MAX keseluruhan.',
    solution: 'SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);'
  },
  {
    id: 'sql-top-per-department', title: 'Top Earner per Department', difficulty: 'Hard', ordered: false,
    description: 'Untuk setiap department, tampilkan nama department dan nama karyawan bergaji tertinggi.',
    hint: 'Gunakan ROW_NUMBER() OVER (PARTITION BY ...).',
    solution: 'WITH r AS (SELECT name, department_id, ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rn FROM employees WHERE department_id IS NOT NULL) SELECT d.name, r.name FROM r JOIN departments d ON d.id = r.department_id WHERE r.rn = 1;'
  },
  {
    id: 'sql-top2-salary-per-dept', title: 'Dua Gaji Tertinggi per Department', difficulty: 'Hard', ordered: false,
    description: 'Untuk setiap department, tampilkan dua gaji tertinggi: kolom nama department, nama karyawan, dan salary. Karyawan tanpa department diabaikan. Jika ada gaji kembar, gunakan peringkat tanpa lompatan.',
    hint: 'DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC), lalu saring peringkat <= 2.',
    solution: 'WITH r AS (SELECT department_id, name, salary, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rk FROM employees WHERE department_id IS NOT NULL) SELECT d.name, r.name, r.salary FROM r JOIN departments d ON d.id = r.department_id WHERE r.rk <= 2;'
  },
  {
    id: 'sql-above-dept-average', title: 'Gaji di Atas Rata-rata Department', difficulty: 'Medium', ordered: false,
    description: 'Tampilkan name dan salary karyawan yang gajinya lebih besar dari rata-rata gaji department-nya sendiri. Karyawan tanpa department diabaikan.',
    hint: 'Correlated subquery: bandingkan dengan AVG(salary) untuk department_id yang sama, atau pakai AVG() OVER (PARTITION BY ...).',
    solution: 'SELECT e.name, e.salary FROM employees e WHERE e.department_id IS NOT NULL AND e.salary > (SELECT AVG(salary) FROM employees WHERE department_id = e.department_id);'
  },
  {
    id: 'sql-employee-manager', title: 'Karyawan dan Manajernya', difficulty: 'Medium', ordered: false,
    description: 'Tampilkan nama karyawan dan nama manajernya (dua kolom: employee, manager). Karyawan yang tidak punya manajer tetap tampil dengan manager NULL.',
    hint: 'Self join: LEFT JOIN employees ke dirinya sendiri lewat manager_id.',
    solution: 'SELECT e.name AS employee, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id;'
  },
  {
    id: 'sql-managers-with-reports', title: 'Manajer dengan Minimal 2 Bawahan', difficulty: 'Medium', ordered: false,
    description: 'Tampilkan nama manajer yang punya minimal 2 bawahan langsung beserta jumlah bawahannya (kolom: name, reports).',
    hint: 'Self join lalu GROUP BY manajer dan HAVING COUNT(*) >= 2.',
    solution: 'SELECT m.name, COUNT(*) AS reports FROM employees e JOIN employees m ON m.id = e.manager_id GROUP BY m.id HAVING COUNT(*) >= 2;'
  },
  {
    id: 'sql-category-tree-path', title: 'Pohon Kategori (Recursive CTE)', difficulty: 'Hard', ordered: true,
    description: 'Tabel categories menyimpan hierarki lewat parent_id. Tampilkan setiap kategori dengan kolom name, depth (root = 0), dan path (contoh "Elektronik > Komputer > Laptop"), urut berdasarkan path secara alfabet.',
    hint: 'WITH RECURSIVE: mulai dari baris parent_id IS NULL, lalu gabungkan anak-anaknya sambil menyambung path.',
    solution: 'WITH RECURSIVE tree(id, name, depth, path) AS (SELECT id, name, 0, name FROM categories WHERE parent_id IS NULL UNION ALL SELECT c.id, c.name, t.depth + 1, t.path || \' > \' || c.name FROM categories c JOIN tree t ON c.parent_id = t.id) SELECT name, depth, path FROM tree ORDER BY path;'
  },
  {
    id: 'sql-subcategories-of', title: 'Semua Sub-kategori di Bawah Furnitur', difficulty: 'Hard', ordered: false,
    description: 'Tampilkan nama semua sub-kategori (langsung maupun tidak langsung) di bawah kategori bernama "Furnitur". Kategori Furnitur sendiri tidak ikut ditampilkan.',
    hint: 'Recursive CTE yang dimulai dari anak-anak langsung Furnitur, lalu turun terus.',
    solution: 'WITH RECURSIVE sub(id, name) AS (SELECT id, name FROM categories WHERE parent_id = (SELECT id FROM categories WHERE name = \'Furnitur\') UNION ALL SELECT c.id, c.name FROM categories c JOIN sub s ON c.parent_id = s.id) SELECT name FROM sub;'
  },
  {
    id: 'sql-running-revenue', title: 'Pendapatan Kumulatif Harian', difficulty: 'Medium', ordered: true,
    description: 'Dari tabel daily_revenue, tampilkan day, revenue, dan running_total (jumlah kumulatif revenue dari hari pertama sampai hari itu), urut berdasarkan day.',
    hint: 'SUM(revenue) OVER (ORDER BY day).',
    solution: 'SELECT day, revenue, SUM(revenue) OVER (ORDER BY day) AS running_total FROM daily_revenue ORDER BY day;'
  },
  {
    id: 'sql-moving-average-3day', title: 'Rata-rata Bergerak 3 Hari', difficulty: 'Hard', ordered: true,
    description: 'Hitung rata-rata revenue 3 hari terakhir (hari itu dan 2 hari sebelumnya), dibulatkan 2 desimal. Tampilkan day dan ma, hanya mulai dari hari ketiga (saat jendela sudah penuh 3 hari), urut berdasarkan day.',
    hint: 'AVG(...) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) dan ROW_NUMBER() untuk memotong dua hari pertama.',
    solution: 'WITH m AS (SELECT day, ROUND(AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS ma, ROW_NUMBER() OVER (ORDER BY day) AS rn FROM daily_revenue) SELECT day, ma FROM m WHERE rn >= 3 ORDER BY day;'
  },
  {
    id: 'sql-day-over-day', title: 'Perubahan Harian', difficulty: 'Medium', ordered: true,
    description: 'Tampilkan day, revenue, dan change (selisih revenue dengan hari sebelumnya; NULL untuk hari pertama), urut berdasarkan day.',
    hint: 'LAG(revenue) OVER (ORDER BY day).',
    solution: 'SELECT day, revenue, revenue - LAG(revenue) OVER (ORDER BY day) AS change FROM daily_revenue ORDER BY day;'
  },
  {
    id: 'sql-login-streak', title: 'Streak Login Terpanjang', difficulty: 'Hard', ordered: false,
    description: 'Tabel logins mencatat tanggal login tiap pelanggan (bisa ada baris ganda di hari yang sama). Untuk setiap pelanggan yang pernah login, tampilkan customer_id dan longest_streak: jumlah hari berturut-turut terpanjang saat ia login.',
    hint: 'Gaps and islands: setelah DISTINCT, kurangkan julianday(login_date) dengan ROW_NUMBER() per pelanggan. Hari berurutan menghasilkan nilai yang sama.',
    solution: 'WITH d AS (SELECT DISTINCT customer_id, login_date FROM logins), g AS (SELECT customer_id, login_date, julianday(login_date) - ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY login_date) AS grp FROM d), s AS (SELECT customer_id, COUNT(*) AS streak FROM g GROUP BY customer_id, grp) SELECT customer_id, MAX(streak) AS longest_streak FROM s GROUP BY customer_id;'
  },
  {
    id: 'sql-multi-category-buyers', title: 'Pembeli Lintas Kategori', difficulty: 'Medium', ordered: false,
    description: 'Tampilkan name pelanggan yang pernah membeli produk dari minimal 2 category berbeda, beserta jumlah kategori berbeda itu (kolom: name, categories).',
    hint: 'JOIN customers, orders, products lalu HAVING COUNT(DISTINCT category) >= 2.',
    solution: 'SELECT c.name, COUNT(DISTINCT p.category) AS categories FROM customers c JOIN orders o ON o.customer_id = c.id JOIN products p ON p.id = o.product_id GROUP BY c.id HAVING COUNT(DISTINCT p.category) >= 2;'
  },
  {
    id: 'sql-unsold-products', title: 'Produk yang Belum Pernah Terjual', difficulty: 'Medium', ordered: false,
    description: 'Tampilkan name dan stock produk yang belum pernah muncul di tabel orders. Selesaikan dengan NOT EXISTS (bukan NOT IN).',
    hint: 'NOT EXISTS (SELECT 1 FROM orders WHERE product_id = products.id).',
    solution: 'SELECT p.name, p.stock FROM products p WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.product_id = p.id);'
  },
  {
    id: 'sql-top-customer-per-city', title: 'Pelanggan Terbesar per Kota', difficulty: 'Hard', ordered: false,
    description: 'Untuk setiap kota, tampilkan pelanggan dengan total belanja (price * quantity) terbesar: kolom city, name, total. Hanya pelanggan yang pernah memesan yang dihitung.',
    hint: 'Hitung total per pelanggan di CTE, lalu ROW_NUMBER() OVER (PARTITION BY city ORDER BY total DESC) = 1.',
    solution: 'WITH t AS (SELECT c.id, c.name, c.city, SUM(p.price * o.quantity) AS total FROM customers c JOIN orders o ON o.customer_id = c.id JOIN products p ON p.id = o.product_id GROUP BY c.id), r AS (SELECT city, name, total, ROW_NUMBER() OVER (PARTITION BY city ORDER BY total DESC) AS rn FROM t) SELECT city, name, total FROM r WHERE rn = 1;'
  },
  {
    id: 'sql-monthly-growth', title: 'Pertumbuhan Pendapatan Bulanan', difficulty: 'Hard', ordered: true,
    description: 'Hitung pendapatan (price * quantity) per bulan berdasarkan ordered_at. Tampilkan month (format YYYY-MM), revenue, prev_revenue (bulan sebelumnya, NULL untuk bulan pertama), dan growth_pct (persen pertumbuhan dibulatkan 1 desimal, NULL untuk bulan pertama). Urut berdasarkan month.',
    hint: 'strftime(\'%Y-%m\', ordered_at) untuk bulan, LAG() untuk bulan sebelumnya.',
    solution: 'WITH m AS (SELECT strftime(\'%Y-%m\', o.ordered_at) AS month, SUM(p.price * o.quantity) AS revenue FROM orders o JOIN products p ON p.id = o.product_id GROUP BY month) SELECT month, revenue, LAG(revenue) OVER (ORDER BY month) AS prev_revenue, ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct FROM m ORDER BY month;'
  },
  {
    id: 'sql-category-share', title: 'Kontribusi Pendapatan per Kategori', difficulty: 'Medium', ordered: true,
    description: 'Tampilkan category, revenue (price * quantity), dan share_pct (persentase terhadap total pendapatan semua kategori, dibulatkan 2 desimal), urut dari revenue terbesar.',
    hint: 'Gabungkan agregat dengan window: SUM(SUM(...)) OVER () memberi total keseluruhan.',
    solution: 'SELECT p.category, SUM(p.price * o.quantity) AS revenue, ROUND(100.0 * SUM(p.price * o.quantity) / SUM(SUM(p.price * o.quantity)) OVER (), 2) AS share_pct FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.category ORDER BY revenue DESC;'
  },
  {
    id: 'sql-median-salary', title: 'Median Gaji', difficulty: 'Hard', ordered: true,
    description: 'Hitung median gaji seluruh karyawan dalam satu kolom bernama median_salary. Bila jumlah data genap, median adalah rata-rata dua nilai tengah. SQLite tidak punya fungsi MEDIAN.',
    hint: 'Beri nomor urut dengan ROW_NUMBER() dan hitung total dengan COUNT() OVER (). Ambil baris di posisi (n + 1) / 2 dan (n + 2) / 2.',
    solution: 'WITH r AS (SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS n FROM employees) SELECT AVG(salary) AS median_salary FROM r WHERE rn IN ((n + 1) / 2, (n + 2) / 2);'
  },
  {
    id: 'sql-project-hours', title: 'Beban Jam per Proyek', difficulty: 'Medium', ordered: true,
    description: 'Dari assignments, tampilkan name proyek, total_hours, dan team_size (jumlah karyawan berbeda) untuk proyek dengan total jam lebih dari 100, urut dari total_hours terbesar.',
    hint: 'JOIN projects dan assignments, GROUP BY proyek, HAVING SUM(hours) > 100.',
    solution: 'SELECT p.name, SUM(a.hours) AS total_hours, COUNT(DISTINCT a.employee_id) AS team_size FROM projects p JOIN assignments a ON a.project_id = p.id GROUP BY p.id HAVING SUM(a.hours) > 100 ORDER BY total_hours DESC;'
  },
  {
    id: 'sql-multi-project-staff', title: 'Karyawan di Banyak Proyek', difficulty: 'Medium', ordered: false,
    description: 'Tampilkan name karyawan yang terlibat di minimal 2 proyek, beserta jumlah proyek (projects) dan total jamnya (total_hours).',
    hint: 'JOIN employees dengan assignments, GROUP BY karyawan, HAVING COUNT(*) >= 2.',
    solution: 'SELECT e.name, COUNT(*) AS projects, SUM(a.hours) AS total_hours FROM employees e JOIN assignments a ON a.employee_id = e.id GROUP BY e.id HAVING COUNT(*) >= 2;'
  },
  {
    id: 'sql-unassigned-employees', title: 'Karyawan Tanpa Proyek', difficulty: 'Medium', ordered: false,
    description: 'Tampilkan name karyawan yang belum ditugaskan ke proyek mana pun, beserta nama department-nya. Jika tidak punya department, tampilkan teks "Tanpa Department" (kolom: name, department).',
    hint: 'LEFT JOIN departments, COALESCE untuk nilai pengganti, dan NOT EXISTS pada assignments.',
    solution: 'SELECT e.name, COALESCE(d.name, \'Tanpa Department\') AS department FROM employees e LEFT JOIN departments d ON d.id = e.department_id WHERE NOT EXISTS (SELECT 1 FROM assignments a WHERE a.employee_id = e.id);'
  },
  {
    id: 'sql-latest-salary', title: 'Gaji Terbaru dari Riwayat', difficulty: 'Medium', ordered: false,
    description: 'salary_history menyimpan riwayat kenaikan gaji. Tampilkan name karyawan dan salary terbarunya (baris dengan effective_date paling akhir per karyawan).',
    hint: 'Cari MAX(effective_date) per karyawan dengan subquery, atau ROW_NUMBER() OVER (PARTITION BY employee_id ORDER BY effective_date DESC) = 1.',
    solution: 'SELECT e.name, h.salary FROM employees e JOIN salary_history h ON h.employee_id = e.id WHERE h.effective_date = (SELECT MAX(effective_date) FROM salary_history WHERE employee_id = e.id);'
  },
  {
    id: 'sql-biggest-raise', title: 'Kenaikan Gaji Terbesar', difficulty: 'Hard', ordered: false,
    description: 'Untuk setiap karyawan yang pernah mengalami kenaikan gaji (punya minimal 2 baris riwayat), tampilkan name dan biggest_raise: kenaikan terbesar dalam satu kali penyesuaian.',
    hint: 'Hitung selisih dengan LAG(salary) OVER (PARTITION BY employee_id ORDER BY effective_date), buang selisih NULL, lalu MAX per karyawan.',
    solution: 'WITH d AS (SELECT employee_id, salary - LAG(salary) OVER (PARTITION BY employee_id ORDER BY effective_date) AS raise FROM salary_history) SELECT e.name, MAX(d.raise) AS biggest_raise FROM d JOIN employees e ON e.id = d.employee_id WHERE d.raise IS NOT NULL GROUP BY e.id;'
  },
  {
    id: 'sql-order-pivot-month', title: 'Pivot Pesanan per Bulan', difficulty: 'Hard', ordered: false,
    description: 'Untuk setiap pelanggan (termasuk yang belum pernah memesan), tampilkan name dan jumlah pesanan pada bulan Januari sampai April 2026 sebagai empat kolom: jan, feb, mar, apr.',
    hint: 'Pivot manual: SUM(CASE WHEN strftime(\'%m\', ordered_at) = \'01\' THEN 1 ELSE 0 END), dengan LEFT JOIN agar pelanggan tanpa pesanan tetap muncul.',
    solution: 'SELECT c.name, SUM(CASE WHEN strftime(\'%m\', o.ordered_at) = \'01\' THEN 1 ELSE 0 END) AS jan, SUM(CASE WHEN strftime(\'%m\', o.ordered_at) = \'02\' THEN 1 ELSE 0 END) AS feb, SUM(CASE WHEN strftime(\'%m\', o.ordered_at) = \'03\' THEN 1 ELSE 0 END) AS mar, SUM(CASE WHEN strftime(\'%m\', o.ordered_at) = \'04\' THEN 1 ELSE 0 END) AS apr FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id;'
  },
  {
    id: 'sql-product-ratings', title: 'Rating Produk', difficulty: 'Medium', ordered: true,
    description: 'Dari tabel reviews, tampilkan name produk, avg_rating (rata-rata rating dibulatkan 2 desimal), dan reviews (jumlah ulasan) untuk produk dengan minimal 2 ulasan. Urut dari avg_rating terbesar, lalu name.',
    hint: 'JOIN products dengan reviews, GROUP BY, HAVING COUNT(*) >= 2, ORDER BY avg_rating DESC, name.',
    solution: 'SELECT p.name, ROUND(AVG(r.rating), 2) AS avg_rating, COUNT(*) AS reviews FROM products p JOIN reviews r ON r.product_id = p.id GROUP BY p.id HAVING COUNT(*) >= 2 ORDER BY avg_rating DESC, p.name;'
  },
  {
    id: 'sql-top2-products-per-category', title: 'Dua Produk Terlaris per Kategori', difficulty: 'Hard', ordered: false,
    description: 'Untuk setiap category, tampilkan maksimal dua produk dengan pendapatan (price * quantity) terbesar: kolom category, name, revenue. Hanya produk yang pernah dipesan.',
    hint: 'Hitung pendapatan per produk di CTE, lalu DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) <= 2.',
    solution: 'WITH rev AS (SELECT p.category, p.name, SUM(p.price * o.quantity) AS revenue FROM products p JOIN orders o ON o.product_id = p.id GROUP BY p.id), r AS (SELECT category, name, revenue, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rk FROM rev) SELECT category, name, revenue FROM r WHERE rk <= 2;'
  },
  {
    id: 'sql-customers-above-average-spend', title: 'Pelanggan dengan Belanja di Atas Rata-rata', difficulty: 'Medium', ordered: false,
    description: 'Hitung total belanja (price * quantity) tiap pelanggan yang pernah memesan. Tampilkan name dan total pelanggan yang totalnya lebih besar dari rata-rata total semua pelanggan tersebut.',
    hint: 'Simpan total per pelanggan dalam CTE, lalu bandingkan dengan (SELECT AVG(total) FROM cte).',
    solution: 'WITH t AS (SELECT c.name, SUM(p.price * o.quantity) AS total FROM customers c JOIN orders o ON o.customer_id = c.id JOIN products p ON p.id = o.product_id GROUP BY c.id) SELECT name, total FROM t WHERE total > (SELECT AVG(total) FROM t);'
  },
  {
    id: 'sql-same-city-pairs', title: 'Pasangan Pelanggan Sekota', difficulty: 'Medium', ordered: false,
    description: 'Tampilkan pasangan pelanggan yang tinggal di kota yang sama (kolom: city, customer_a, customer_b). Tiap pasangan hanya muncul sekali (a.id < b.id).',
    hint: 'Self join customers dengan kondisi kota sama dan a.id < b.id.',
    solution: 'SELECT a.city, a.name AS customer_a, b.name AS customer_b FROM customers a JOIN customers b ON a.city = b.city AND a.id < b.id;'
  },
  {
    id: 'sql-tenure-band', title: 'Masa Kerja dan Level', difficulty: 'Medium', ordered: true,
    description: 'Hitung masa kerja karyawan dalam tahun penuh sampai tanggal 2026-01-01: CAST((julianday(\'2026-01-01\') - julianday(hired_at)) / 365.25 AS INTEGER). Tampilkan name, tenure_years, dan band: "Senior" bila >= 5 tahun, "Mid" bila >= 2 tahun, selain itu "Junior". Urut dari tenure_years terbesar, lalu name.',
    hint: 'CASE WHEN dengan batas dari yang terbesar ke terkecil.',
    solution: 'SELECT name, CAST((julianday(\'2026-01-01\') - julianday(hired_at)) / 365.25 AS INTEGER) AS tenure_years, CASE WHEN CAST((julianday(\'2026-01-01\') - julianday(hired_at)) / 365.25 AS INTEGER) >= 5 THEN \'Senior\' WHEN CAST((julianday(\'2026-01-01\') - julianday(hired_at)) / 365.25 AS INTEGER) >= 2 THEN \'Mid\' ELSE \'Junior\' END AS band FROM employees ORDER BY tenure_years DESC, name;'
  },
  {
    id: 'sql-dept-payroll-share', title: 'Porsi Payroll per Department', difficulty: 'Hard', ordered: true,
    description: 'Untuk setiap department (termasuk yang belum punya karyawan), tampilkan name, payroll (total gaji, 0 bila kosong), pct (persen terhadap total payroll semua department, dibulatkan 2 desimal), dan rnk (peringkat payroll dengan RANK). Urut dari payroll terbesar.',
    hint: 'LEFT JOIN, COALESCE(SUM(salary), 0), lalu window SUM(...) OVER () dan RANK() OVER (ORDER BY ...) di atas hasil GROUP BY.',
    solution: 'SELECT d.name, COALESCE(SUM(e.salary), 0) AS payroll, ROUND(100.0 * COALESCE(SUM(e.salary), 0) / SUM(COALESCE(SUM(e.salary), 0)) OVER (), 2) AS pct, RANK() OVER (ORDER BY COALESCE(SUM(e.salary), 0) DESC) AS rnk FROM departments d LEFT JOIN employees e ON e.department_id = d.id GROUP BY d.id ORDER BY payroll DESC;'
  },
  {
    id: 'sql-first-last-order', title: 'Rentang Pesanan Pertama dan Terakhir', difficulty: 'Medium', ordered: false,
    description: 'Untuk pelanggan dengan minimal 2 pesanan, tampilkan name, first_order, last_order, dan span_days (selisih hari antara pesanan pertama dan terakhir sebagai bilangan bulat).',
    hint: 'MIN/MAX(ordered_at) dan julianday() untuk selisih hari, HAVING COUNT(*) >= 2.',
    solution: 'SELECT c.name, MIN(o.ordered_at) AS first_order, MAX(o.ordered_at) AS last_order, CAST(julianday(MAX(o.ordered_at)) - julianday(MIN(o.ordered_at)) AS INTEGER) AS span_days FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.id HAVING COUNT(*) >= 2;'
  },
  {
    id: 'sql-salary-quartiles', title: 'Kuartil Gaji', difficulty: 'Medium', ordered: true,
    description: 'Bagi karyawan menjadi 4 kelompok sama besar berdasarkan gaji (kuartil 1 = gaji terendah). Tampilkan name, salary, dan quartile, urut dari gaji terkecil.',
    hint: 'NTILE(4) OVER (ORDER BY salary).',
    solution: 'SELECT name, salary, NTILE(4) OVER (ORDER BY salary) AS quartile FROM employees ORDER BY salary;'
  }
]
