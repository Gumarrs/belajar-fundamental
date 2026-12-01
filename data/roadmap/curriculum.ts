import { slugify } from '../../lib/utils/slug'
import type { Course, Module } from '../../types'

// Judul topik dipisah dengan ";". Slug judul harus sama dengan id materi di content/.
const mod = (title: string, topics: string): Module => ({
  title,
  topics: topics.split(';').map(t => ({ id: slugify(t.trim()), title: t.trim() }))
})

export const courses: Course[] = [
  {
    id: 'fundamentals', title: 'Programming Fundamentals', level: 'Beginner', icon: 'i-lucide-blocks',
    description: 'Konsep dasar yang berlaku di semua bahasa pemrograman.',
    modules: [
      mod('Dasar', 'Programming Concepts; Algorithm, Pseudocode, Flowchart; Variables and Constants; Data Types; Operators; Input and Output; Type Conversion'),
      mod('Control Flow', 'If, Else If, Else; Switch Case; For, While, Do While; Nested Loops; Break and Continue'),
      mod('Functions', 'Functions; Parameters and Return Values; Scope; Recursion; Error Handling')
    ]
  },
  {
    id: 'python', title: 'Python Programming', level: 'Beginner', icon: 'i-lucide-file-code',
    description: 'Dari sintaks dasar sampai OOP di Python.',
    modules: [
      mod('Dasar Python', 'Syntax and Variables; Data Types; String; List, Tuple, Set, Dictionary; Conditions and Loops'),
      mod('Fungsi dan Idiom', 'Functions; Lambda; List Comprehension; Modules; Exception Handling; File Handling; Iterators and Generators'),
      mod('OOP Python', 'OOP; Classes; Inheritance; Encapsulation; Polymorphism; Abstraction')
    ]
  },
  {
    id: 'javascript', title: 'JavaScript Programming', level: 'Beginner', icon: 'i-lucide-braces',
    description: 'Bahasa web, termasuk pemrograman asynchronous.',
    modules: [
      mod('Dasar JavaScript', 'var, let, const; Data Types; Operators; Conditions and Loops; Functions and Arrow Functions'),
      mod('Data dan Fungsi', 'Arrays and Array Methods; Objects; Destructuring; Scope and Hoisting; Closures; Higher Order Functions'),
      mod('Asynchronous dan OOP', 'Callbacks; Promises; Async Await; Event Loop; Prototypes; Classes and OOP')
    ]
  },
  {
    id: 'sql', title: 'SQL Mastery', level: 'Intermediate', icon: 'i-lucide-database',
    description: 'Query, relasi, agregasi, dan optimasi database.',
    modules: [
      mod('Dasar Database', 'Database Fundamentals; Tables, Rows, Columns; Primary Key and Foreign Key; SELECT, INSERT, UPDATE, DELETE; WHERE, ORDER BY, LIMIT'),
      mod('Analisis Data', 'Aggregate Functions; GROUP BY and HAVING; JOIN; Subquery; CTE; CASE WHEN; UNION; Window Functions'),
      mod('Desain dan Performa', 'Index; Normalization; Query Optimization; Transactions')
    ]
  },
  {
    id: 'oop', title: 'Object Oriented Programming', level: 'Intermediate', icon: 'i-lucide-boxes',
    description: 'Prinsip desain berorientasi objek.',
    modules: [
      mod('Dasar', 'Classes and Objects; Constructor; Attributes and Methods'),
      mod('Pilar OOP', 'Encapsulation; Inheritance; Polymorphism; Abstraction'),
      mod('Desain', 'Composition; Aggregation; SOLID Principles')
    ]
  },
  {
    id: 'data-structures', title: 'Data Structures', level: 'Intermediate', icon: 'i-lucide-network',
    description: 'Cara menyusun data agar operasi menjadi efisien.',
    modules: [
      mod('Linear', 'Static Array; Dynamic Array; String; Multidimensional Array; Linked List; Singly Linked List; Doubly Linked List; Circular Linked List'),
      mod('Stack, Queue, Hashing', 'Stack; Queue; Circular Queue; Deque; Hash Table; Hash Map; Set'),
      mod('Tree dan Graph', 'Binary Tree; Binary Search Tree; AVL Tree; Heap; Priority Queue; Trie; Graph; Disjoint Set')
    ]
  },
  {
    id: 'algorithms', title: 'Algorithms', level: 'Advanced', icon: 'i-lucide-workflow',
    description: 'Searching, sorting, graph, dan teknik pemecahan masalah.',
    modules: [
      mod('Searching dan Sorting', 'Linear Search; Binary Search; Bubble Sort; Selection Sort; Insertion Sort; Merge Sort; Quick Sort; Heap Sort'),
      mod('Rekursi dan Graph', 'Recursion; Backtracking; BFS and DFS; Dijkstra; Topological Sort; Union Find'),
      mod('Teknik', 'Two Pointers; Sliding Window; Prefix Sum; Greedy; Divide and Conquer; Dynamic Programming')
    ]
  },
  {
    id: 'big-o', title: 'Big O Notation', level: 'Intermediate', icon: 'i-lucide-chart-line',
    description: 'Mengukur efisiensi waktu dan memori.',
    modules: [
      mod('Kompleksitas Umum', 'O(1); O(log n); O(n); O(n log n); O(n^2); O(2^n); O(n!)'),
      mod('Analisis', 'Time Complexity; Space Complexity; Best, Average, Worst Case; Amortized Complexity')
    ]
  },
  {
    id: 'problem-solving', title: 'Problem Solving', level: 'Beginner', icon: 'i-lucide-puzzle',
    description: 'Strategi memecahkan masalah, latihan logika, dan persiapan interview.',
    modules: [
      mod('Strategi', 'Problem Solving Framework; Debugging; Edge Cases; Optimization'),
      mod('Interview', 'Coding Interview Strategy; Timed Test')
    ]
  },
  {
    id: 'system-problem-solving', title: 'System Problem Solving & AI Engineering', level: 'Intermediate', icon: 'i-lucide-activity',
    description: 'Berpikir level sistem: troubleshooting dengan evidence, memakai AI secara bertanggung jawab, dan menjawab interview.',
    modules: [
      mod('Fondasi', 'Pergeseran Cara Kerja Engineer; System Level Problem Solving; Framework Define sampai Prevent; Symptom Hypothesis Evidence Root Cause'),
      mod('Troubleshooting', 'Metrics Utama dan Cara Membacanya; Troubleshooting Latency; Kasus API Lambat CPU Rendah; Kasus Database Cepat API Lambat; Kasus CPU Spike Setelah Deployment; Kasus Data Tidak Konsisten; Kasus Queue Backlog; Kasus System Green User Mengeluh; Kasus Lebih Cepat tapi Lebih Mahal'),
      mod('AI Engineering', 'Memakai AI di Codebase Baru; Prompt Template untuk Troubleshooting; Prompt Template untuk Perubahan Kode; Mengevaluasi Jawaban AI; Risiko AI-assisted Engineering'),
      mod('Desain dan Biaya', 'System Design 100.000 Concurrent Users; Transaction Reliability dan Idempotency; Kasus Cloud Cost Naik; Interview Bank dan Checklist System dan AI')
    ]
  },
  {
    id: 'cost-control', title: 'Cost Control F&B', level: 'Intermediate', icon: 'i-lucide-calculator',
    description: 'Dari recipe dan stok sampai margin, variance, finding, corrective action, dan rumus keuangan untuk analisis bisnis F&B.',
    modules: [
      mod('Fundamental', 'Cost Control ERP Data Analyst dan Deep Dive; Margin Ideal Expected dan Actual; COGS dan Gross Margin'),
      mod('Operasional dan Data', 'UOM dan Recipe; Sold Item dan Expected Usage; Stok dan Inventory Movement; Process Rendemen dan Waste; Alur Data Operasional'),
      mod('Analisis', 'Cost Driver; Variance Usage dan Penyusutan; Finding dan Corrective Action; Sales Mix dan Threshold Gap'),
      mod('Strategis dan Keuangan', 'Profit and Loss Forecasting dan KPI; Kamus Biaya dan Produksi; Anggaran dan EVM; ROI ROE NPV dan IRR; BEP dan GMROI; Case Study Margin Turun Waste Naik; Interview Bank dan Checklist 10 Hari')
    ]
  }
]
