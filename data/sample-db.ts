export const sampleSql = `
PRAGMA foreign_keys = ON;
CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT NOT NULL, location TEXT);
CREATE TABLE employees (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, department_id INTEGER REFERENCES departments(id),
  salary INTEGER NOT NULL, hired_at TEXT, manager_id INTEGER REFERENCES employees(id)
);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT, price INTEGER NOT NULL, stock INTEGER NOT NULL DEFAULT 0);
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, email TEXT UNIQUE);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(id),
  product_id INTEGER NOT NULL REFERENCES products(id), quantity INTEGER NOT NULL, ordered_at TEXT
);

INSERT INTO departments VALUES (1,'Engineering','Jakarta'),(2,'Marketing','Bandung'),(3,'Finance','Surabaya'),(4,'Research','Yogyakarta');
INSERT INTO employees VALUES
 (1,'Ayu',1,22000000,'2019-03-01',NULL),(2,'Budi',1,15000000,'2021-07-15',1),(3,'Citra',1,18000000,'2020-01-20',1),
 (4,'Dimas',2,12000000,'2022-02-10',5),(5,'Eka',2,16000000,'2018-11-05',NULL),(6,'Fajar',3,14000000,'2021-05-30',NULL),
 (7,'Gita',3,11000000,'2023-08-01',6),(8,'Hadi',NULL,9000000,'2024-01-12',NULL);
INSERT INTO products VALUES
 (1,'Laptop','Elektronik',12500000,10),(2,'Mouse','Aksesoris',150000,200),(3,'Keyboard','Aksesoris',450000,120),
 (4,'Monitor','Elektronik',2300000,35),(5,'Meja','Furnitur',1200000,15),(6,'Kursi','Furnitur',950000,0);
INSERT INTO customers VALUES
 (1,'Rina','Jakarta','rina@example.com'),(2,'Sandi','Bandung','sandi@example.com'),(3,'Tari','Jakarta','tari@example.com'),
 (4,'Umar','Medan','umar@example.com'),(5,'Vina','Surabaya','vina@example.com');
INSERT INTO orders VALUES
 (1,1,1,1,'2026-01-05'),(2,1,2,2,'2026-01-05'),(3,2,3,1,'2026-02-11'),(4,3,4,2,'2026-02-20'),
 (5,2,2,5,'2026-03-02'),(6,4,5,1,'2026-03-15'),(7,1,3,1,'2026-04-01'),(8,3,1,1,'2026-04-18');

-- Tabel tambahan untuk soal query kompleks (CTE, window function, recursive).
CREATE TABLE categories (id INTEGER PRIMARY KEY, name TEXT NOT NULL, parent_id INTEGER REFERENCES categories(id));
CREATE TABLE projects (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, department_id INTEGER REFERENCES departments(id),
  budget INTEGER NOT NULL, start_date TEXT, end_date TEXT
);
CREATE TABLE assignments (
  employee_id INTEGER NOT NULL REFERENCES employees(id), project_id INTEGER NOT NULL REFERENCES projects(id),
  hours INTEGER NOT NULL, PRIMARY KEY (employee_id, project_id)
);
CREATE TABLE logins (customer_id INTEGER NOT NULL REFERENCES customers(id), login_date TEXT NOT NULL);
CREATE TABLE reviews (
  id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id),
  customer_id INTEGER NOT NULL REFERENCES customers(id), rating INTEGER NOT NULL, created_at TEXT
);
CREATE TABLE daily_revenue (day TEXT PRIMARY KEY, revenue INTEGER NOT NULL);
CREATE TABLE salary_history (
  id INTEGER PRIMARY KEY, employee_id INTEGER NOT NULL REFERENCES employees(id),
  effective_date TEXT NOT NULL, salary INTEGER NOT NULL
);

INSERT INTO categories VALUES
 (1,'Elektronik',NULL),(2,'Komputer',1),(3,'Laptop',2),(4,'Aksesoris Komputer',2),(5,'Audio',1),
 (6,'Furnitur',NULL),(7,'Meja Kerja',6),(8,'Kursi Kantor',6),(9,'Kursi Gaming',8);
INSERT INTO projects VALUES
 (1,'Portal Mahasiswa',1,500000000,'2026-01-10','2026-06-30'),(2,'Kampanye Ramadan',2,150000000,'2026-02-01','2026-04-15'),
 (3,'Audit Tahunan',3,80000000,'2026-03-01','2026-05-31'),(4,'Aplikasi Mobile',1,350000000,'2026-02-15',NULL),
 (5,'Riset AI',4,200000000,'2026-01-20','2026-12-31'),(6,'Branding Ulang',2,90000000,'2026-04-01',NULL);
INSERT INTO assignments VALUES
 (1,1,120),(2,1,200),(3,1,150),(2,4,80),(3,4,100),(1,4,40),(4,2,90),(5,2,60),(6,3,110),(7,3,70),(5,5,30),(4,5,25),(3,5,20);
INSERT INTO logins VALUES
 (1,'2026-03-01'),(1,'2026-03-02'),(1,'2026-03-02'),(1,'2026-03-03'),(1,'2026-03-04'),(1,'2026-03-06'),(1,'2026-03-07'),(1,'2026-03-10'),
 (2,'2026-03-01'),(2,'2026-03-03'),(2,'2026-03-05'),
 (3,'2026-03-05'),(3,'2026-03-06'),(3,'2026-03-07'),(3,'2026-03-08'),(3,'2026-03-09'),(3,'2026-03-10'),
 (4,'2026-03-10');
INSERT INTO reviews VALUES
 (1,1,1,5,'2026-01-20'),(2,1,3,4,'2026-02-02'),(3,1,2,5,'2026-02-10'),(4,2,1,3,'2026-01-25'),(5,2,2,4,'2026-03-10'),
 (6,3,2,2,'2026-02-20'),(7,3,1,3,'2026-04-10'),(8,4,3,5,'2026-03-05'),(9,4,5,4,'2026-03-20'),(10,5,4,3,'2026-04-01'),
 (11,2,3,5,'2026-04-02'),(12,3,5,2,'2026-04-12');
INSERT INTO daily_revenue VALUES
 ('2026-04-01',1200000),('2026-04-02',1500000),('2026-04-03',900000),('2026-04-04',1800000),('2026-04-05',2100000),
 ('2026-04-06',1700000),('2026-04-07',2500000),('2026-04-08',2300000),('2026-04-09',2000000),('2026-04-10',2800000);
INSERT INTO salary_history VALUES
 (1,1,'2019-03-01',15000000),(2,1,'2021-01-01',18000000),(3,1,'2023-01-01',22000000),
 (4,2,'2021-07-15',12000000),(5,2,'2023-07-15',15000000),
 (6,3,'2020-01-20',14000000),(7,3,'2022-01-20',16000000),(8,3,'2024-01-20',18000000),
 (9,4,'2022-02-10',12000000),
 (10,5,'2018-11-05',10000000),(11,5,'2020-11-05',13000000),(12,5,'2023-11-05',16000000),
 (13,6,'2021-05-30',12000000),(14,6,'2023-05-30',14000000),
 (15,7,'2023-08-01',11000000),(16,8,'2024-01-12',9000000);
`
