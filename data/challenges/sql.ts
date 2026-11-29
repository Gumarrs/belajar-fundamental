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
  }
]
