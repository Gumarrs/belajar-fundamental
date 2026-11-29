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
`
