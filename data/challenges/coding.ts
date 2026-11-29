import type { Challenge } from '../../types'

// Tambah soal baru dengan menambahkan objek ke array ini.
export const challenges: Challenge[] = [
  {
    "id": "odd-even",
    "title": "Odd or Even",
    "difficulty": "Beginner",
    "category": "Logic",
    "description": "Tentukan apakah bilangan bulat n ganjil atau genap.",
    "input": "Bilangan bulat n",
    "output": "String \"even\" atau \"odd\"",
    "constraints": [
      "-10^9 <= n <= 10^9"
    ],
    "hint": "Gunakan operator modulo.",
    "time": "O(1)",
    "space": "O(1)",
    "fn": "oddEven",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          4
        ],
        "expected": "even"
      },
      {
        "args": [
          7
        ],
        "expected": "odd"
      },
      {
        "args": [
          0
        ],
        "expected": "even"
      },
      {
        "args": [
          -3
        ],
        "expected": "odd"
      }
    ],
    "solution": {
      "javascript": "function oddEven(n) {\n  return n % 2 === 0 ? 'even' : 'odd';\n}",
      "python": "def oddEven(n):\n    return 'even' if n % 2 == 0 else 'odd'"
    }
  },
  {
    "id": "find-maximum",
    "title": "Find Maximum",
    "difficulty": "Beginner",
    "category": "Array",
    "description": "Kembalikan nilai terbesar dalam array.",
    "input": "Array angka nums",
    "output": "Angka terbesar",
    "constraints": [
      "1 <= panjang <= 10^5"
    ],
    "hint": "Simpan kandidat terbesar sambil iterasi.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "findMax",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            3,
            9,
            2
          ]
        ],
        "expected": 9
      },
      {
        "args": [
          [
            -5,
            -1,
            -8
          ]
        ],
        "expected": -1
      },
      {
        "args": [
          [
            7
          ]
        ],
        "expected": 7
      }
    ],
    "solution": {
      "javascript": "function findMax(nums) {\n  let best = nums[0];\n  for (const n of nums) if (n > best) best = n;\n  return best;\n}",
      "python": "def findMax(nums):\n    best = nums[0]\n    for n in nums:\n        if n > best:\n            best = n\n    return best"
    }
  },
  {
    "id": "find-minimum",
    "title": "Find Minimum",
    "difficulty": "Beginner",
    "category": "Array",
    "description": "Kembalikan nilai terkecil dalam array.",
    "input": "Array angka nums",
    "output": "Angka terkecil",
    "constraints": [
      "1 <= panjang <= 10^5"
    ],
    "hint": "Sama seperti maksimum, balik perbandingannya.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "findMin",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            3,
            9,
            2
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            -5,
            -1,
            -8
          ]
        ],
        "expected": -8
      },
      {
        "args": [
          [
            0,
            0
          ]
        ],
        "expected": 0
      }
    ],
    "solution": {
      "javascript": "function findMin(nums) {\n  let best = nums[0];\n  for (const n of nums) if (n < best) best = n;\n  return best;\n}",
      "python": "def findMin(nums):\n    best = nums[0]\n    for n in nums:\n        if n < best:\n            best = n\n    return best"
    }
  },
  {
    "id": "factorial",
    "title": "Factorial",
    "difficulty": "Beginner",
    "category": "Math",
    "description": "Hitung n faktorial.",
    "input": "Bilangan bulat n",
    "output": "n!",
    "constraints": [
      "0 <= n <= 18"
    ],
    "hint": "0! = 1.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "factorial",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          0
        ],
        "expected": 1
      },
      {
        "args": [
          1
        ],
        "expected": 1
      },
      {
        "args": [
          5
        ],
        "expected": 120
      },
      {
        "args": [
          10
        ],
        "expected": 3628800
      }
    ],
    "solution": {
      "javascript": "function factorial(n) {\n  let result = 1;\n  for (let i = 2; i <= n; i++) result *= i;\n  return result;\n}",
      "python": "def factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result"
    }
  },
  {
    "id": "fibonacci",
    "title": "Fibonacci",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "description": "Kembalikan bilangan Fibonacci ke-n dengan F(0)=0 dan F(1)=1.",
    "input": "Bilangan bulat n",
    "output": "F(n)",
    "constraints": [
      "0 <= n <= 70"
    ],
    "hint": "Cukup simpan dua nilai terakhir.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "fib",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          0
        ],
        "expected": 0
      },
      {
        "args": [
          1
        ],
        "expected": 1
      },
      {
        "args": [
          10
        ],
        "expected": 55
      },
      {
        "args": [
          50
        ],
        "expected": 12586269025
      }
    ],
    "solution": {
      "javascript": "function fib(n) {\n  let a = 0, b = 1;\n  for (let i = 0; i < n; i++) [a, b] = [b, a + b];\n  return a;\n}",
      "python": "def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a"
    }
  },
  {
    "id": "palindrome",
    "title": "Palindrome",
    "difficulty": "Easy",
    "category": "String",
    "description": "Periksa apakah teks palindrom, abaikan huruf besar/kecil dan karakter non-alfanumerik.",
    "input": "String s",
    "output": "Boolean",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Bersihkan string lalu bandingkan dengan kebalikannya.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "isPalindrome",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "katak"
        ],
        "expected": true
      },
      {
        "args": [
          "Kasur ini rusak"
        ],
        "expected": true
      },
      {
        "args": [
          "codepath"
        ],
        "expected": false
      },
      {
        "args": [
          ""
        ],
        "expected": true
      },
      {
        "args": [
          "A man, a plan, a canal: Panama"
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function isPalindrome(s) {\n  const t = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n  return t === [...t].reverse().join('');\n}",
      "python": "def isPalindrome(s):\n    t = ''.join(c for c in s.lower() if c.isalnum())\n    return t == t[::-1]"
    }
  },
  {
    "id": "reverse-string",
    "title": "Reverse String",
    "difficulty": "Beginner",
    "category": "String",
    "description": "Balik urutan karakter.",
    "input": "String s",
    "output": "String terbalik",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Iterasi dari belakang.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "reverseString",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "abc"
        ],
        "expected": "cba"
      },
      {
        "args": [
          ""
        ],
        "expected": ""
      },
      {
        "args": [
          "Halo Dunia"
        ],
        "expected": "ainuD olaH"
      }
    ],
    "solution": {
      "javascript": "function reverseString(s) {\n  return [...s].reverse().join('');\n}",
      "python": "def reverseString(s):\n    return s[::-1]"
    }
  },
  {
    "id": "fizzbuzz",
    "title": "FizzBuzz",
    "difficulty": "Beginner",
    "category": "Logic",
    "description": "Untuk 1..n: kelipatan 3 menjadi \"Fizz\", kelipatan 5 menjadi \"Buzz\", keduanya \"FizzBuzz\", selain itu angkanya sebagai string.",
    "input": "Bilangan bulat n",
    "output": "Array string",
    "constraints": [
      "1 <= n <= 10^4"
    ],
    "hint": "Periksa kelipatan 15 lebih dulu.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "fizzBuzz",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          3
        ],
        "expected": [
          "1",
          "2",
          "Fizz"
        ]
      },
      {
        "args": [
          5
        ],
        "expected": [
          "1",
          "2",
          "Fizz",
          "4",
          "Buzz"
        ]
      },
      {
        "args": [
          15
        ],
        "expected": [
          "1",
          "2",
          "Fizz",
          "4",
          "Buzz",
          "Fizz",
          "7",
          "8",
          "Fizz",
          "Buzz",
          "11",
          "Fizz",
          "13",
          "14",
          "FizzBuzz"
        ]
      }
    ],
    "solution": {
      "javascript": "function fizzBuzz(n) {\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    out.push(i % 15 === 0 ? 'FizzBuzz' : i % 3 === 0 ? 'Fizz' : i % 5 === 0 ? 'Buzz' : String(i));\n  }\n  return out;\n}",
      "python": "def fizzBuzz(n):\n    out = []\n    for i in range(1, n + 1):\n        out.append('FizzBuzz' if i % 15 == 0 else 'Fizz' if i % 3 == 0 else 'Buzz' if i % 5 == 0 else str(i))\n    return out"
    }
  },
  {
    "id": "prime-number",
    "title": "Prime Number",
    "difficulty": "Easy",
    "category": "Math",
    "description": "Tentukan apakah n bilangan prima.",
    "input": "Bilangan bulat n",
    "output": "Boolean",
    "constraints": [
      "-10^6 <= n <= 10^9"
    ],
    "hint": "Cukup cek pembagi sampai akar n.",
    "time": "O(sqrt n)",
    "space": "O(1)",
    "fn": "isPrime",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          2
        ],
        "expected": true
      },
      {
        "args": [
          1
        ],
        "expected": false
      },
      {
        "args": [
          9
        ],
        "expected": false
      },
      {
        "args": [
          97
        ],
        "expected": true
      },
      {
        "args": [
          -7
        ],
        "expected": false
      },
      {
        "args": [
          1000003
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function isPrime(n) {\n  if (n < 2) return false;\n  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;\n  return true;\n}",
      "python": "def isPrime(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i += 1\n    return True"
    }
  },
  {
    "id": "count-vowels",
    "title": "Count Vowels",
    "difficulty": "Beginner",
    "category": "String",
    "description": "Hitung huruf vokal (a, i, u, e, o) tanpa membedakan kapital.",
    "input": "String s",
    "output": "Jumlah vokal",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Gunakan set vokal.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "countVowels",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "CodePath"
        ],
        "expected": 3
      },
      {
        "args": [
          "xyz"
        ],
        "expected": 0
      },
      {
        "args": [
          "AIUEO"
        ],
        "expected": 5
      },
      {
        "args": [
          ""
        ],
        "expected": 0
      }
    ],
    "solution": {
      "javascript": "function countVowels(s) {\n  let n = 0;\n  for (const c of s.toLowerCase()) if ('aiueo'.includes(c)) n++;\n  return n;\n}",
      "python": "def countVowels(s):\n    return sum(c in 'aiueo' for c in s.lower())"
    }
  },
  {
    "id": "character-frequency",
    "title": "Character Frequency",
    "difficulty": "Easy",
    "category": "Hash Map",
    "description": "Hitung frekuensi tiap karakter.",
    "input": "String s",
    "output": "Object/dict karakter ke jumlah",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Gunakan hash map.",
    "time": "O(n)",
    "space": "O(k)",
    "fn": "charFrequency",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "aab"
        ],
        "expected": {
          "a": 2,
          "b": 1
        }
      },
      {
        "args": [
          ""
        ],
        "expected": {}
      },
      {
        "args": [
          "banana"
        ],
        "expected": {
          "b": 1,
          "a": 3,
          "n": 2
        }
      }
    ],
    "solution": {
      "javascript": "function charFrequency(s) {\n  const freq = {};\n  for (const c of s) freq[c] = (freq[c] ?? 0) + 1;\n  return freq;\n}",
      "python": "def charFrequency(s):\n    freq = {}\n    for c in s:\n        freq[c] = freq.get(c, 0) + 1\n    return freq"
    }
  },
  {
    "id": "remove-duplicates",
    "title": "Remove Duplicates",
    "difficulty": "Easy",
    "category": "Array",
    "description": "Hapus duplikat dengan mempertahankan urutan kemunculan pertama.",
    "input": "Array nums",
    "output": "Array unik",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Catat nilai yang sudah dilihat dalam set.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "removeDuplicates",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            2,
            3,
            1
          ]
        ],
        "expected": [
          1,
          2,
          3
        ]
      },
      {
        "args": [
          []
        ],
        "expected": []
      },
      {
        "args": [
          [
            5,
            5,
            5
          ]
        ],
        "expected": [
          5
        ]
      }
    ],
    "solution": {
      "javascript": "function removeDuplicates(nums) {\n  return [...new Set(nums)];\n}",
      "python": "def removeDuplicates(nums):\n    return list(dict.fromkeys(nums))"
    }
  },
  {
    "id": "missing-number",
    "title": "Missing Number",
    "difficulty": "Easy",
    "category": "Array",
    "description": "Array berisi n angka unik dari rentang 0..n. Cari satu angka yang hilang.",
    "input": "Array nums",
    "output": "Angka yang hilang",
    "constraints": [
      "1 <= n <= 10^4"
    ],
    "hint": "Bandingkan dengan jumlah deret 0..n.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "missingNumber",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            3,
            0,
            1
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            0,
            1
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            1
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            9,
            6,
            4,
            2,
            3,
            5,
            7,
            0,
            1
          ]
        ],
        "expected": 8
      }
    ],
    "solution": {
      "javascript": "function missingNumber(nums) {\n  const n = nums.length;\n  return (n * (n + 1)) / 2 - nums.reduce((a, b) => a + b, 0);\n}",
      "python": "def missingNumber(nums):\n    n = len(nums)\n    return n * (n + 1) // 2 - sum(nums)"
    }
  },
  {
    "id": "anagram",
    "title": "Valid Anagram",
    "difficulty": "Easy",
    "category": "String",
    "description": "Tentukan apakah dua string merupakan anagram.",
    "input": "String a dan b",
    "output": "Boolean",
    "constraints": [
      "panjang <= 10^5",
      "huruf kecil"
    ],
    "hint": "Urutkan atau hitung frekuensi.",
    "time": "O(n log n)",
    "space": "O(n)",
    "fn": "isAnagram",
    "params": [
      "a",
      "b"
    ],
    "tests": [
      {
        "args": [
          "listen",
          "silent"
        ],
        "expected": true
      },
      {
        "args": [
          "abc",
          "abd"
        ],
        "expected": false
      },
      {
        "args": [
          "aa",
          "a"
        ],
        "expected": false
      },
      {
        "args": [
          "",
          ""
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function isAnagram(a, b) {\n  const key = (s) => [...s].sort().join('');\n  return key(a) === key(b);\n}",
      "python": "def isAnagram(a, b):\n    return sorted(a) == sorted(b)"
    }
  },
  {
    "id": "pattern-triangle",
    "title": "Pattern Printing",
    "difficulty": "Beginner",
    "category": "Logic",
    "description": "Buat segitiga bintang setinggi n sebagai array string.",
    "input": "Bilangan bulat n",
    "output": "Array string",
    "constraints": [
      "0 <= n <= 100"
    ],
    "hint": "Baris ke-i berisi i bintang.",
    "time": "O(n^2)",
    "space": "O(n^2)",
    "fn": "triangle",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          3
        ],
        "expected": [
          "*",
          "**",
          "***"
        ]
      },
      {
        "args": [
          1
        ],
        "expected": [
          "*"
        ]
      },
      {
        "args": [
          0
        ],
        "expected": []
      }
    ],
    "solution": {
      "javascript": "function triangle(n) {\n  return Array.from({ length: n }, (_, i) => '*'.repeat(i + 1));\n}",
      "python": "def triangle(n):\n    return ['*' * i for i in range(1, n + 1)]"
    }
  },
  {
    "id": "matrix-transpose",
    "title": "Matrix Transpose",
    "difficulty": "Easy",
    "category": "Matrix",
    "description": "Kembalikan transpose dari matriks.",
    "input": "Matriks m x n",
    "output": "Matriks n x m",
    "constraints": [
      "1 <= m, n <= 100"
    ],
    "hint": "Elemen [i][j] pindah ke [j][i].",
    "time": "O(m*n)",
    "space": "O(m*n)",
    "fn": "transpose",
    "params": [
      "matrix"
    ],
    "tests": [
      {
        "args": [
          [
            [
              1,
              2,
              3
            ],
            [
              4,
              5,
              6
            ]
          ]
        ],
        "expected": [
          [
            1,
            4
          ],
          [
            2,
            5
          ],
          [
            3,
            6
          ]
        ]
      },
      {
        "args": [
          [
            [
              1
            ]
          ]
        ],
        "expected": [
          [
            1
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function transpose(matrix) {\n  return matrix[0].map((_, j) => matrix.map((row) => row[j]));\n}",
      "python": "def transpose(matrix):\n    return [list(col) for col in zip(*matrix)]"
    }
  },
  {
    "id": "two-sum",
    "title": "Two Sum",
    "difficulty": "Medium",
    "category": "Hash Map",
    "description": "Cari indeks dua angka yang jumlahnya target. Kembalikan indeks menaik.",
    "input": "Array nums dan target",
    "output": "Array [i, j]",
    "constraints": [
      "tepat satu jawaban",
      "2 <= panjang <= 10^5"
    ],
    "hint": "Simpan nilai yang sudah dilihat beserta indeksnya.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "twoSum",
    "params": [
      "nums",
      "target"
    ],
    "tests": [
      {
        "args": [
          [
            2,
            7,
            11,
            15
          ],
          9
        ],
        "expected": [
          0,
          1
        ]
      },
      {
        "args": [
          [
            3,
            2,
            4
          ],
          6
        ],
        "expected": [
          1,
          2
        ]
      },
      {
        "args": [
          [
            3,
            3
          ],
          6
        ],
        "expected": [
          0,
          1
        ]
      }
    ],
    "solution": {
      "javascript": "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}",
      "python": "def twoSum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i\n    return []"
    }
  },
  {
    "id": "valid-parentheses",
    "title": "Valid Parentheses",
    "difficulty": "Medium",
    "category": "Stack",
    "description": "Periksa apakah urutan kurung ()[]{} valid.",
    "input": "String s",
    "output": "Boolean",
    "constraints": [
      "0 <= panjang <= 10^4"
    ],
    "hint": "Gunakan stack.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "isValid",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "()[]{}"
        ],
        "expected": true
      },
      {
        "args": [
          "(]"
        ],
        "expected": false
      },
      {
        "args": [
          "([)]"
        ],
        "expected": false
      },
      {
        "args": [
          "{[]}"
        ],
        "expected": true
      },
      {
        "args": [
          "("
        ],
        "expected": false
      },
      {
        "args": [
          ""
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function isValid(s) {\n  const pairs = { ')': '(', ']': '[', '}': '{' };\n  const stack = [];\n  for (const c of s) {\n    if (c in pairs) {\n      if (stack.pop() !== pairs[c]) return false;\n    } else stack.push(c);\n  }\n  return stack.length === 0;\n}",
      "python": "def isValid(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for c in s:\n        if c in pairs:\n            if not stack or stack.pop() != pairs[c]:\n                return False\n        else:\n            stack.append(c)\n    return not stack"
    }
  },
  {
    "id": "binary-search",
    "title": "Binary Search",
    "difficulty": "Easy",
    "category": "Array",
    "description": "Kembalikan indeks target pada array terurut, atau -1.",
    "input": "Array nums terurut dan target",
    "output": "Indeks atau -1",
    "constraints": [
      "nilai unik",
      "wajib O(log n)"
    ],
    "hint": "Persempit rentang kiri dan kanan.",
    "time": "O(log n)",
    "space": "O(1)",
    "fn": "binarySearch",
    "params": [
      "nums",
      "target"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            3,
            5,
            7,
            9
          ],
          7
        ],
        "expected": 3
      },
      {
        "args": [
          [
            1,
            3,
            5
          ],
          2
        ],
        "expected": -1
      },
      {
        "args": [
          [],
          1
        ],
        "expected": -1
      },
      {
        "args": [
          [
            5
          ],
          5
        ],
        "expected": 0
      }
    ],
    "solution": {
      "javascript": "function binarySearch(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}",
      "python": "def binarySearch(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1"
    }
  },
  {
    "id": "reverse-linked-list",
    "title": "Reverse Linked List",
    "difficulty": "Medium",
    "category": "Linked List",
    "description": "Linked list direpresentasikan sebagai node {value, next} (Python: dict). Balik list dan kembalikan head baru.",
    "input": "head (node atau null/None)",
    "output": "head baru",
    "constraints": [
      "0 <= node <= 1000"
    ],
    "hint": "Pindahkan pointer next satu per satu.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "reverseList",
    "params": [
      "head"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 3,
                "next": null
              }
            }
          }
        ],
        "expected": {
          "value": 3,
          "next": {
            "value": 2,
            "next": {
              "value": 1,
              "next": null
            }
          }
        }
      },
      {
        "args": [
          null
        ],
        "expected": null
      },
      {
        "args": [
          {
            "value": 9,
            "next": null
          }
        ],
        "expected": {
          "value": 9,
          "next": null
        }
      }
    ],
    "solution": {
      "javascript": "function reverseList(head) {\n  let prev = null;\n  while (head) {\n    const next = head.next;\n    head.next = prev;\n    prev = head;\n    head = next;\n  }\n  return prev;\n}",
      "python": "def reverseList(head):\n    prev = None\n    while head:\n        nxt = head['next']\n        head['next'] = prev\n        prev, head = head, nxt\n    return prev"
    }
  },
  {
    "id": "tree-depth",
    "title": "Maximum Tree Depth",
    "difficulty": "Medium",
    "category": "Tree",
    "description": "Hitung kedalaman maksimum binary tree {value, left, right} (Python: dict).",
    "input": "root",
    "output": "Kedalaman",
    "constraints": [
      "0 <= node <= 10^4"
    ],
    "hint": "1 + maksimum kedalaman kedua anak.",
    "time": "O(n)",
    "space": "O(h)",
    "fn": "maxDepth",
    "params": [
      "root"
    ],
    "tests": [
      {
        "args": [
          null
        ],
        "expected": 0
      },
      {
        "args": [
          {
            "value": 1,
            "left": null,
            "right": null
          }
        ],
        "expected": 1
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": {
                "value": 3,
                "left": null,
                "right": null
              },
              "right": null
            },
            "right": {
              "value": 4,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": 3
      }
    ],
    "solution": {
      "javascript": "function maxDepth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}",
      "python": "def maxDepth(root):\n    if not root:\n        return 0\n    return 1 + max(maxDepth(root['left']), maxDepth(root['right']))"
    }
  },
  {
    "id": "count-islands",
    "title": "Number of Islands",
    "difficulty": "Hard",
    "category": "Graph",
    "description": "Hitung jumlah pulau pada grid berisi 1 (darat) dan 0 (air). Sel terhubung secara horizontal/vertikal.",
    "input": "Grid angka",
    "output": "Jumlah pulau",
    "constraints": [
      "1 <= baris, kolom <= 300"
    ],
    "hint": "Lakukan DFS dari setiap daratan yang belum dikunjungi.",
    "time": "O(m*n)",
    "space": "O(m*n)",
    "fn": "numIslands",
    "params": [
      "grid"
    ],
    "tests": [
      {
        "args": [
          [
            [
              1,
              1,
              0
            ],
            [
              0,
              1,
              0
            ],
            [
              0,
              0,
              1
            ]
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            [
              0,
              0
            ],
            [
              0,
              0
            ]
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            [
              1,
              0,
              1
            ],
            [
              0,
              1,
              0
            ],
            [
              1,
              0,
              1
            ]
          ]
        ],
        "expected": 5
      }
    ],
    "solution": {
      "javascript": "function numIslands(grid) {\n  const seen = new Set();\n  let count = 0;\n  for (let r = 0; r < grid.length; r++) {\n    for (let c = 0; c < grid[0].length; c++) {\n      if (grid[r][c] !== 1 || seen.has(r + ',' + c)) continue;\n      count++;\n      const stack = [[r, c]];\n      while (stack.length) {\n        const [i, j] = stack.pop();\n        const key = i + ',' + j;\n        if (grid[i]?.[j] !== 1 || seen.has(key)) continue;\n        seen.add(key);\n        stack.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]);\n      }\n    }\n  }\n  return count;\n}",
      "python": "def numIslands(grid):\n    rows, cols = len(grid), len(grid[0])\n    seen, count = set(), 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != 1 or (r, c) in seen:\n                continue\n            count += 1\n            stack = [(r, c)]\n            while stack:\n                i, j = stack.pop()\n                if 0 <= i < rows and 0 <= j < cols and grid[i][j] == 1 and (i, j) not in seen:\n                    seen.add((i, j))\n                    stack += [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]\n    return count"
    }
  },
  {
    "id": "max-subarray",
    "title": "Maximum Subarray",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Cari jumlah terbesar dari subarray berurutan (tidak kosong).",
    "input": "Array nums",
    "output": "Jumlah maksimum",
    "constraints": [
      "1 <= panjang <= 10^5"
    ],
    "hint": "Algoritma Kadane: lanjutkan atau mulai baru.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "maxSubarray",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          [
            1
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            -3,
            -1,
            -2
          ]
        ],
        "expected": -1
      },
      {
        "args": [
          [
            5,
            4,
            -1,
            7,
            8
          ]
        ],
        "expected": 23
      }
    ],
    "solution": {
      "javascript": "function maxSubarray(nums) {\n  let current = nums[0], best = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    current = Math.max(nums[i], current + nums[i]);\n    best = Math.max(best, current);\n  }\n  return best;\n}",
      "python": "def maxSubarray(nums):\n    current = best = nums[0]\n    for x in nums[1:]:\n        current = max(x, current + x)\n        best = max(best, current)\n    return best"
    }
  },
  {
    "id": "coin-change",
    "title": "Coin Change",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "description": "Cari jumlah koin minimum untuk membentuk amount, atau -1 bila tidak mungkin.",
    "input": "Array coins dan amount",
    "output": "Jumlah koin minimum",
    "constraints": [
      "1 <= coins <= 12",
      "0 <= amount <= 10^4"
    ],
    "hint": "dp[a] = 1 + min(dp[a - coin]).",
    "time": "O(amount * coins)",
    "space": "O(amount)",
    "fn": "coinChange",
    "params": [
      "coins",
      "amount"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            5
          ],
          11
        ],
        "expected": 3
      },
      {
        "args": [
          [
            2
          ],
          3
        ],
        "expected": -1
      },
      {
        "args": [
          [
            1
          ],
          0
        ],
        "expected": 0
      },
      {
        "args": [
          [
            1,
            3,
            4
          ],
          6
        ],
        "expected": 2
      }
    ],
    "solution": {
      "javascript": "function coinChange(coins, amount) {\n  const dp = Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let a = 1; a <= amount; a++) {\n    for (const c of coins) if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}",
      "python": "def coinChange(coins, amount):\n    dp = [0] + [float('inf')] * amount\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a:\n                dp[a] = min(dp[a], dp[a - c] + 1)\n    return -1 if dp[amount] == float('inf') else dp[amount]"
    }
  },
  {
    "id": "longest-unique-substring",
    "title": "Longest Unique Substring",
    "difficulty": "Hard",
    "category": "String",
    "description": "Cari panjang substring terpanjang tanpa karakter berulang.",
    "input": "String s",
    "output": "Panjang",
    "constraints": [
      "0 <= panjang <= 5*10^4"
    ],
    "hint": "Sliding window dengan posisi terakhir tiap karakter.",
    "time": "O(n)",
    "space": "O(k)",
    "fn": "longestUnique",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "abcabcbb"
        ],
        "expected": 3
      },
      {
        "args": [
          "bbbbb"
        ],
        "expected": 1
      },
      {
        "args": [
          "pwwkew"
        ],
        "expected": 3
      },
      {
        "args": [
          ""
        ],
        "expected": 0
      },
      {
        "args": [
          "abba"
        ],
        "expected": 2
      }
    ],
    "solution": {
      "javascript": "function longestUnique(s) {\n  const last = new Map();\n  let start = 0, best = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (last.has(s[i]) && last.get(s[i]) >= start) start = last.get(s[i]) + 1;\n    last.set(s[i], i);\n    best = Math.max(best, i - start + 1);\n  }\n  return best;\n}",
      "python": "def longestUnique(s):\n    last, start, best = {}, 0, 0\n    for i, c in enumerate(s):\n        if c in last and last[c] >= start:\n            start = last[c] + 1\n        last[c] = i\n        best = max(best, i - start + 1)\n    return best"
    }
  },
  {
    "id": "debug-sum",
    "title": "Debug: Sum of Array",
    "difficulty": "Easy",
    "category": "Debugging",
    "description": "Kode awal seharusnya menjumlahkan semua elemen, tetapi mengandung bug. Perbaiki.",
    "input": "Array nums",
    "output": "Jumlah",
    "constraints": [
      "0 <= panjang <= 10^4"
    ],
    "hint": "Periksa batas loop dan nilai awal.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "sumAll",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          []
        ],
        "expected": 0
      },
      {
        "args": [
          [
            10
          ]
        ],
        "expected": 10
      }
    ],
    "solution": {
      "javascript": "function sumAll(nums) {\n  let total = 0;\n  for (let i = 0; i < nums.length; i++) total += nums[i];\n  return total;\n}",
      "python": "def sumAll(nums):\n    total = 0\n    for i in range(len(nums)):\n        total += nums[i]\n    return total"
    },
    "starter": {
      "javascript": "function sumAll(nums) {\n  let total = 0;\n  for (let i = 1; i < nums.length; i++) total += nums[i];\n  return total;\n}",
      "python": "def sumAll(nums):\n    total = 0\n    for i in range(1, len(nums)):\n        total += nums[i]\n    return total"
    }
  }
]
