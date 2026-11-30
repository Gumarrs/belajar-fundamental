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
  },
  {
    "id": "contains-nearby-duplicate",
    "title": "Contains Nearby Duplicate",
    "difficulty": "Easy",
    "category": "Hash Map",
    "description": "Kembalikan true jika ada dua indeks berbeda i dan j dengan nums[i] == nums[j] dan |i - j| <= k.",
    "input": "Array nums dan bilangan k",
    "output": "Boolean",
    "constraints": [
      "0 <= panjang <= 10^5",
      "0 <= k <= 10^5"
    ],
    "hint": "Simpan indeks terakhir tiap nilai di hash map.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "containsNearbyDuplicate",
    "params": [
      "nums",
      "k"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3,
            1
          ],
          3
        ],
        "expected": true
      },
      {
        "args": [
          [
            1,
            0,
            1,
            1
          ],
          1
        ],
        "expected": true
      },
      {
        "args": [
          [
            1,
            2,
            3,
            1,
            2,
            3
          ],
          2
        ],
        "expected": false
      },
      {
        "args": [
          [],
          1
        ],
        "expected": false
      },
      {
        "args": [
          [
            5
          ],
          0
        ],
        "expected": false
      },
      {
        "args": [
          [
            1,
            1
          ],
          0
        ],
        "expected": false
      },
      {
        "args": [
          [
            7,
            8,
            9,
            7
          ],
          2
        ],
        "expected": false
      }
    ],
    "solution": {
      "javascript": "function containsNearbyDuplicate(nums, k) {\n  const last = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    if (last.has(nums[i]) && i - last.get(nums[i]) <= k) return true;\n    last.set(nums[i], i);\n  }\n  return false;\n}",
      "python": "def containsNearbyDuplicate(nums, k):\n    last = {}\n    for i, x in enumerate(nums):\n        if x in last and i - last[x] <= k:\n            return True\n        last[x] = i\n    return False"
    }
  },
  {
    "id": "product-except-self",
    "title": "Product of Array Except Self",
    "difficulty": "Medium",
    "category": "Array",
    "description": "Kembalikan array res di mana res[i] adalah hasil kali semua elemen nums kecuali nums[i]. Dilarang memakai pembagian.",
    "input": "Array angka nums",
    "output": "Array hasil kali",
    "constraints": [
      "2 <= panjang <= 10^5",
      "Hasil muat di 32-bit"
    ],
    "hint": "Hitung hasil kali prefix dari kiri, lalu hasil kali suffix dari kanan.",
    "time": "O(n)",
    "space": "O(1) tambahan",
    "fn": "productExceptSelf",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ]
        ],
        "expected": [
          24,
          12,
          8,
          6
        ]
      },
      {
        "args": [
          [
            -1,
            1,
            0,
            -3,
            3
          ]
        ],
        "expected": [
          0,
          0,
          9,
          0,
          0
        ]
      },
      {
        "args": [
          [
            2,
            3
          ]
        ],
        "expected": [
          3,
          2
        ]
      },
      {
        "args": [
          [
            1,
            1,
            1,
            1
          ]
        ],
        "expected": [
          1,
          1,
          1,
          1
        ]
      },
      {
        "args": [
          [
            0,
            0,
            2
          ]
        ],
        "expected": [
          0,
          0,
          0
        ]
      },
      {
        "args": [
          [
            5,
            2,
            10
          ]
        ],
        "expected": [
          20,
          50,
          10
        ]
      }
    ],
    "solution": {
      "javascript": "function productExceptSelf(nums) {\n  const n = nums.length;\n  const res = new Array(n).fill(1);\n  let left = 1;\n  for (let i = 0; i < n; i++) { res[i] = left; left *= nums[i]; }\n  let right = 1;\n  for (let i = n - 1; i >= 0; i--) { res[i] *= right; right *= nums[i]; }\n  return res;\n}",
      "python": "def productExceptSelf(nums):\n    n = len(nums)\n    res = [1] * n\n    left = 1\n    for i in range(n):\n        res[i] = left\n        left *= nums[i]\n    right = 1\n    for i in range(n - 1, -1, -1):\n        res[i] *= right\n        right *= nums[i]\n    return res"
    }
  },
  {
    "id": "group-anagrams",
    "title": "Group Anagrams",
    "difficulty": "Medium",
    "category": "Hash Map",
    "description": "Kelompokkan kata yang merupakan anagram satu sama lain. Agar hasil pasti, urutkan kata di dalam tiap kelompok secara alfabet, lalu urutkan antar kelompok berdasarkan kata pertamanya.",
    "input": "Array string words",
    "output": "Array of array string",
    "constraints": [
      "0 <= panjang <= 10^4",
      "Huruf kecil a-z"
    ],
    "hint": "Gunakan huruf yang sudah diurutkan sebagai key hash map.",
    "time": "O(n * k log k)",
    "space": "O(n * k)",
    "fn": "groupAnagrams",
    "params": [
      "words"
    ],
    "tests": [
      {
        "args": [
          [
            "eat",
            "tea",
            "tan",
            "ate",
            "nat",
            "bat"
          ]
        ],
        "expected": [
          [
            "ate",
            "eat",
            "tea"
          ],
          [
            "bat"
          ],
          [
            "nat",
            "tan"
          ]
        ]
      },
      {
        "args": [
          [
            ""
          ]
        ],
        "expected": [
          [
            ""
          ]
        ]
      },
      {
        "args": [
          [
            "a"
          ]
        ],
        "expected": [
          [
            "a"
          ]
        ]
      },
      {
        "args": [
          [
            "abc",
            "bca",
            "cab",
            "xyz",
            "zyx",
            "foo"
          ]
        ],
        "expected": [
          [
            "abc",
            "bca",
            "cab"
          ],
          [
            "foo"
          ],
          [
            "xyz",
            "zyx"
          ]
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
            "listen",
            "silent",
            "enlist",
            "google",
            "gogole"
          ]
        ],
        "expected": [
          [
            "enlist",
            "listen",
            "silent"
          ],
          [
            "gogole",
            "google"
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function groupAnagrams(words) {\n  const map = new Map();\n  for (const w of words) {\n    const key = [...w].sort().join('');\n    if (!map.has(key)) map.set(key, []);\n    map.get(key).push(w);\n  }\n  const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);\n  return [...map.values()].map(g => g.sort(cmp)).sort((a, b) => cmp(a[0], b[0]));\n}",
      "python": "def groupAnagrams(words):\n    groups = {}\n    for w in words:\n        groups.setdefault(''.join(sorted(w)), []).append(w)\n    return sorted(sorted(g) for g in groups.values())"
    }
  },
  {
    "id": "top-k-frequent",
    "title": "Top K Frequent Elements",
    "difficulty": "Medium",
    "category": "Hash Map",
    "description": "Kembalikan k nilai yang paling sering muncul. Urutkan dari frekuensi terbesar; jika frekuensi sama, nilai yang lebih kecil lebih dulu.",
    "input": "Array nums dan bilangan k",
    "output": "Array k nilai",
    "constraints": [
      "1 <= k <= jumlah nilai unik",
      "1 <= panjang <= 10^5"
    ],
    "hint": "Hitung frekuensi dengan hash map lalu urutkan entri-nya.",
    "time": "O(n log n)",
    "space": "O(n)",
    "fn": "topKFrequent",
    "params": [
      "nums",
      "k"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            1,
            1,
            2,
            2,
            3
          ],
          2
        ],
        "expected": [
          1,
          2
        ]
      },
      {
        "args": [
          [
            1
          ],
          1
        ],
        "expected": [
          1
        ]
      },
      {
        "args": [
          [
            4,
            4,
            5,
            5,
            6
          ],
          2
        ],
        "expected": [
          4,
          5
        ]
      },
      {
        "args": [
          [
            3,
            0,
            1,
            0
          ],
          1
        ],
        "expected": [
          0
        ]
      },
      {
        "args": [
          [
            -1,
            -1,
            2,
            2,
            3
          ],
          3
        ],
        "expected": [
          -1,
          2,
          3
        ]
      },
      {
        "args": [
          [
            5,
            3,
            5,
            3,
            5,
            1,
            1,
            1
          ],
          2
        ],
        "expected": [
          1,
          5
        ]
      }
    ],
    "solution": {
      "javascript": "function topKFrequent(nums, k) {\n  const count = new Map();\n  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);\n  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, k).map(e => e[0]);\n}",
      "python": "from collections import Counter\n\ndef topKFrequent(nums, k):\n    count = Counter(nums)\n    ranked = sorted(count.items(), key=lambda p: (-p[1], p[0]))\n    return [x for x, _ in ranked[:k]]"
    }
  },
  {
    "id": "subarray-sum-equals-k",
    "title": "Subarray Sum Equals K",
    "difficulty": "Medium",
    "category": "Hash Map",
    "description": "Hitung banyaknya subarray berurutan yang jumlahnya tepat k. Array boleh berisi angka negatif.",
    "input": "Array nums dan bilangan k",
    "output": "Jumlah subarray",
    "constraints": [
      "0 <= panjang <= 2 * 10^4",
      "Nilai bisa negatif"
    ],
    "hint": "Prefix sum + hash map: berapa kali (prefix - k) pernah muncul?",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "subarraySum",
    "params": [
      "nums",
      "k"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            1,
            1
          ],
          2
        ],
        "expected": 2
      },
      {
        "args": [
          [
            1,
            2,
            3
          ],
          3
        ],
        "expected": 2
      },
      {
        "args": [
          [
            1,
            -1,
            0
          ],
          0
        ],
        "expected": 3
      },
      {
        "args": [
          [
            3,
            4,
            7,
            2,
            -3,
            1,
            4,
            2
          ],
          7
        ],
        "expected": 4
      },
      {
        "args": [
          [],
          0
        ],
        "expected": 0
      },
      {
        "args": [
          [
            0,
            0,
            0
          ],
          0
        ],
        "expected": 6
      },
      {
        "args": [
          [
            -1,
            -1,
            1
          ],
          0
        ],
        "expected": 1
      }
    ],
    "solution": {
      "javascript": "function subarraySum(nums, k) {\n  const seen = new Map([[0, 1]]);\n  let sum = 0, count = 0;\n  for (const x of nums) {\n    sum += x;\n    count += seen.get(sum - k) || 0;\n    seen.set(sum, (seen.get(sum) || 0) + 1);\n  }\n  return count;\n}",
      "python": "def subarraySum(nums, k):\n    seen = {0: 1}\n    total = count = 0\n    for x in nums:\n        total += x\n        count += seen.get(total - k, 0)\n        seen[total] = seen.get(total, 0) + 1\n    return count"
    }
  },
  {
    "id": "longest-consecutive-sequence",
    "title": "Longest Consecutive Sequence",
    "difficulty": "Medium",
    "category": "Hash Map",
    "description": "Cari panjang urutan bilangan berurutan (misalnya 1,2,3,4) terpanjang di dalam array yang tidak terurut. Wajib O(n), tanpa sorting.",
    "input": "Array nums",
    "output": "Panjang terpanjang",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Masukkan ke set. Mulai hitung hanya dari angka yang x - 1 tidak ada.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "longestConsecutive",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            100,
            4,
            200,
            1,
            3,
            2
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            0,
            3,
            7,
            2,
            5,
            8,
            4,
            6,
            0,
            1
          ]
        ],
        "expected": 9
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
            1,
            2,
            0,
            1
          ]
        ],
        "expected": 3
      },
      {
        "args": [
          [
            9,
            1,
            4,
            7,
            3,
            -1,
            0,
            5,
            8,
            -1,
            6
          ]
        ],
        "expected": 7
      },
      {
        "args": [
          [
            10
          ]
        ],
        "expected": 1
      }
    ],
    "solution": {
      "javascript": "function longestConsecutive(nums) {\n  const set = new Set(nums);\n  let best = 0;\n  for (const x of set) {\n    if (set.has(x - 1)) continue;\n    let len = 1;\n    while (set.has(x + len)) len++;\n    best = Math.max(best, len);\n  }\n  return best;\n}",
      "python": "def longestConsecutive(nums):\n    s = set(nums)\n    best = 0\n    for x in s:\n        if x - 1 in s:\n            continue\n        length = 1\n        while x + length in s:\n            length += 1\n        best = max(best, length)\n    return best"
    }
  },
  {
    "id": "three-sum",
    "title": "3Sum",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "description": "Cari semua triplet unik [a, b, c] dengan a + b + c = 0. Tiap triplet diurutkan menaik dan daftar triplet diurutkan menaik (leksikografis). Tidak boleh ada triplet ganda.",
    "input": "Array nums",
    "output": "Array of triplet",
    "constraints": [
      "0 <= panjang <= 3000"
    ],
    "hint": "Urutkan dulu, tetapkan satu angka, lalu pakai two pointers; lewati duplikat.",
    "time": "O(n^2)",
    "space": "O(1) tambahan",
    "fn": "threeSum",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            -1,
            0,
            1,
            2,
            -1,
            -4
          ]
        ],
        "expected": [
          [
            -1,
            -1,
            2
          ],
          [
            -1,
            0,
            1
          ]
        ]
      },
      {
        "args": [
          [
            0,
            1,
            1
          ]
        ],
        "expected": []
      },
      {
        "args": [
          [
            0,
            0,
            0
          ]
        ],
        "expected": [
          [
            0,
            0,
            0
          ]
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
            -2,
            0,
            0,
            2,
            2
          ]
        ],
        "expected": [
          [
            -2,
            0,
            2
          ]
        ]
      },
      {
        "args": [
          [
            -4,
            -2,
            -2,
            -2,
            0,
            1,
            2,
            2,
            2,
            3,
            3,
            4,
            4,
            6,
            6
          ]
        ],
        "expected": [
          [
            -4,
            -2,
            6
          ],
          [
            -4,
            0,
            4
          ],
          [
            -4,
            1,
            3
          ],
          [
            -4,
            2,
            2
          ],
          [
            -2,
            -2,
            4
          ],
          [
            -2,
            0,
            2
          ]
        ]
      },
      {
        "args": [
          [
            3,
            -2,
            1,
            0,
            -1,
            2,
            -3
          ]
        ],
        "expected": [
          [
            -3,
            0,
            3
          ],
          [
            -3,
            1,
            2
          ],
          [
            -2,
            -1,
            3
          ],
          [
            -2,
            0,
            2
          ],
          [
            -1,
            0,
            1
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function threeSum(nums) {\n  nums = [...nums].sort((a, b) => a - b);\n  const res = [];\n  for (let i = 0; i < nums.length - 2; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    let l = i + 1, r = nums.length - 1;\n    while (l < r) {\n      const s = nums[i] + nums[l] + nums[r];\n      if (s < 0) l++;\n      else if (s > 0) r--;\n      else {\n        res.push([nums[i], nums[l], nums[r]]);\n        l++; r--;\n        while (l < r && nums[l] === nums[l - 1]) l++;\n        while (l < r && nums[r] === nums[r + 1]) r--;\n      }\n    }\n  }\n  return res;\n}",
      "python": "def threeSum(nums):\n    nums = sorted(nums)\n    res = []\n    for i in range(len(nums) - 2):\n        if i > 0 and nums[i] == nums[i - 1]:\n            continue\n        l, r = i + 1, len(nums) - 1\n        while l < r:\n            s = nums[i] + nums[l] + nums[r]\n            if s < 0:\n                l += 1\n            elif s > 0:\n                r -= 1\n            else:\n                res.append([nums[i], nums[l], nums[r]])\n                l += 1\n                r -= 1\n                while l < r and nums[l] == nums[l - 1]:\n                    l += 1\n                while l < r and nums[r] == nums[r + 1]:\n                    r -= 1\n    return res"
    }
  },
  {
    "id": "container-with-most-water",
    "title": "Container With Most Water",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "description": "Array height berisi tinggi garis vertikal pada posisi 0..n-1. Pilih dua garis yang bersama sumbu x membentuk wadah dengan volume air terbanyak. Kembalikan luas maksimum.",
    "input": "Array height",
    "output": "Luas maksimum",
    "constraints": [
      "2 <= panjang <= 10^5"
    ],
    "hint": "Mulai dari dua ujung, geser sisi yang lebih pendek.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "maxArea",
    "params": [
      "height"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            8,
            6,
            2,
            5,
            4,
            8,
            3,
            7
          ]
        ],
        "expected": 49
      },
      {
        "args": [
          [
            1,
            1
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            4,
            3,
            2,
            1,
            4
          ]
        ],
        "expected": 16
      },
      {
        "args": [
          [
            1,
            2,
            1
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            2,
            3,
            4,
            5,
            18,
            17,
            6
          ]
        ],
        "expected": 17
      },
      {
        "args": [
          [
            0,
            0,
            0,
            5
          ]
        ],
        "expected": 0
      }
    ],
    "solution": {
      "javascript": "function maxArea(height) {\n  let l = 0, r = height.length - 1, best = 0;\n  while (l < r) {\n    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));\n    if (height[l] < height[r]) l++; else r--;\n  }\n  return best;\n}",
      "python": "def maxArea(height):\n    l, r, best = 0, len(height) - 1, 0\n    while l < r:\n        best = max(best, min(height[l], height[r]) * (r - l))\n        if height[l] < height[r]:\n            l += 1\n        else:\n            r -= 1\n    return best"
    }
  },
  {
    "id": "trapping-rain-water",
    "title": "Trapping Rain Water",
    "difficulty": "Hard",
    "category": "Two Pointers",
    "description": "Diberikan elevation map berupa array tinggi batang (lebar tiap batang 1). Hitung total air hujan yang tertahan di antara batang.",
    "input": "Array height",
    "output": "Total air tertahan",
    "constraints": [
      "0 <= panjang <= 2 * 10^4"
    ],
    "hint": "Air di satu posisi = min(maks kiri, maks kanan) - tinggi. Dua pointer cukup, tanpa array bantu.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "trap",
    "params": [
      "height"
    ],
    "tests": [
      {
        "args": [
          [
            0,
            1,
            0,
            2,
            1,
            0,
            1,
            3,
            2,
            1,
            2,
            1
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          [
            4,
            2,
            0,
            3,
            2,
            5
          ]
        ],
        "expected": 9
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
            3
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            1,
            2,
            3
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            5,
            4,
            3,
            2,
            1
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            2,
            0,
            2
          ]
        ],
        "expected": 2
      }
    ],
    "solution": {
      "javascript": "function trap(height) {\n  let l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, water = 0;\n  while (l < r) {\n    if (height[l] < height[r]) {\n      leftMax = Math.max(leftMax, height[l]);\n      water += leftMax - height[l++];\n    } else {\n      rightMax = Math.max(rightMax, height[r]);\n      water += rightMax - height[r--];\n    }\n  }\n  return water;\n}",
      "python": "def trap(height):\n    l, r = 0, len(height) - 1\n    left_max = right_max = water = 0\n    while l < r:\n        if height[l] < height[r]:\n            left_max = max(left_max, height[l])\n            water += left_max - height[l]\n            l += 1\n        else:\n            right_max = max(right_max, height[r])\n            water += right_max - height[r]\n            r -= 1\n    return water"
    }
  },
  {
    "id": "merge-intervals",
    "title": "Merge Intervals",
    "difficulty": "Medium",
    "category": "Array",
    "description": "Gabungkan semua interval yang tumpang tindih (interval yang bersentuhan seperti [1,4] dan [4,5] juga digabung). Kembalikan interval hasil, terurut dari awal terkecil.",
    "input": "Array of [start, end]",
    "output": "Array of interval",
    "constraints": [
      "0 <= jumlah <= 10^4",
      "start <= end"
    ],
    "hint": "Urutkan berdasarkan start, lalu perluas interval terakhir bila tumpang tindih.",
    "time": "O(n log n)",
    "space": "O(n)",
    "fn": "mergeIntervals",
    "params": [
      "intervals"
    ],
    "tests": [
      {
        "args": [
          [
            [
              1,
              3
            ],
            [
              2,
              6
            ],
            [
              8,
              10
            ],
            [
              15,
              18
            ]
          ]
        ],
        "expected": [
          [
            1,
            6
          ],
          [
            8,
            10
          ],
          [
            15,
            18
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              4
            ],
            [
              4,
              5
            ]
          ]
        ],
        "expected": [
          [
            1,
            5
          ]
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
            [
              1,
              4
            ],
            [
              0,
              4
            ]
          ]
        ],
        "expected": [
          [
            0,
            4
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              4
            ],
            [
              2,
              3
            ]
          ]
        ],
        "expected": [
          [
            1,
            4
          ]
        ]
      },
      {
        "args": [
          [
            [
              5,
              6
            ],
            [
              1,
              2
            ],
            [
              2,
              4
            ]
          ]
        ],
        "expected": [
          [
            1,
            4
          ],
          [
            5,
            6
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function mergeIntervals(intervals) {\n  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);\n  const res = [];\n  for (const [start, end] of sorted) {\n    const last = res[res.length - 1];\n    if (last && start <= last[1]) last[1] = Math.max(last[1], end);\n    else res.push([start, end]);\n  }\n  return res;\n}",
      "python": "def mergeIntervals(intervals):\n    res = []\n    for start, end in sorted(intervals):\n        if res and start <= res[-1][1]:\n            res[-1][1] = max(res[-1][1], end)\n        else:\n            res.append([start, end])\n    return res"
    }
  },
  {
    "id": "rotate-array",
    "title": "Rotate Array",
    "difficulty": "Medium",
    "category": "Array",
    "description": "Putar array ke kanan sebanyak k langkah dan kembalikan array hasil. k bisa lebih besar dari panjang array, bahkan negatif (negatif berarti putar ke kiri).",
    "input": "Array nums dan bilangan k",
    "output": "Array hasil putaran",
    "constraints": [
      "0 <= panjang <= 10^5",
      "-10^9 <= k <= 10^9"
    ],
    "hint": "Normalkan k dengan modulo panjang array, lalu gabungkan dua potongan.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "rotateArray",
    "params": [
      "nums",
      "k"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ],
          3
        ],
        "expected": [
          5,
          6,
          7,
          1,
          2,
          3,
          4
        ]
      },
      {
        "args": [
          [
            -1,
            -100,
            3,
            99
          ],
          2
        ],
        "expected": [
          3,
          99,
          -1,
          -100
        ]
      },
      {
        "args": [
          [
            1,
            2
          ],
          5
        ],
        "expected": [
          2,
          1
        ]
      },
      {
        "args": [
          [],
          3
        ],
        "expected": []
      },
      {
        "args": [
          [
            1
          ],
          0
        ],
        "expected": [
          1
        ]
      },
      {
        "args": [
          [
            1,
            2,
            3
          ],
          -1
        ],
        "expected": [
          2,
          3,
          1
        ]
      },
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ],
          4
        ],
        "expected": [
          1,
          2,
          3,
          4
        ]
      }
    ],
    "solution": {
      "javascript": "function rotateArray(nums, k) {\n  const n = nums.length;\n  if (!n) return [];\n  const s = ((k % n) + n) % n;\n  return [...nums.slice(n - s), ...nums.slice(0, n - s)];\n}",
      "python": "def rotateArray(nums, k):\n    n = len(nums)\n    if not n:\n        return []\n    s = k % n\n    return nums[n - s:] + nums[:n - s]"
    }
  },
  {
    "id": "move-zeroes",
    "title": "Move Zeroes",
    "difficulty": "Easy",
    "category": "Two Pointers",
    "description": "Pindahkan semua angka 0 ke akhir array tanpa mengubah urutan relatif angka bukan nol. Kembalikan array hasil.",
    "input": "Array nums",
    "output": "Array hasil",
    "constraints": [
      "0 <= panjang <= 10^4"
    ],
    "hint": "Pakai satu pointer untuk posisi tulis berikutnya.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "moveZeroes",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            0,
            1,
            0,
            3,
            12
          ]
        ],
        "expected": [
          1,
          3,
          12,
          0,
          0
        ]
      },
      {
        "args": [
          [
            0
          ]
        ],
        "expected": [
          0
        ]
      },
      {
        "args": [
          [
            1,
            2,
            3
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
            0,
            0,
            1
          ]
        ],
        "expected": [
          1,
          0,
          0
        ]
      },
      {
        "args": [
          [
            4,
            0,
            0,
            5,
            0,
            6
          ]
        ],
        "expected": [
          4,
          5,
          6,
          0,
          0,
          0
        ]
      }
    ],
    "solution": {
      "javascript": "function moveZeroes(nums) {\n  const arr = [...nums];\n  let write = 0;\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] !== 0) arr[write++] = arr[i];\n  }\n  while (write < arr.length) arr[write++] = 0;\n  return arr;\n}",
      "python": "def moveZeroes(nums):\n    arr = list(nums)\n    write = 0\n    for x in arr:\n        if x != 0:\n            arr[write] = x\n            write += 1\n    for i in range(write, len(arr)):\n        arr[i] = 0\n    return arr"
    }
  },
  {
    "id": "sort-colors",
    "title": "Sort Colors (Dutch Flag)",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "description": "Array hanya berisi 0, 1, dan 2. Urutkan menaik dalam satu kali lintasan tanpa memakai fungsi sort. Kembalikan array hasil.",
    "input": "Array nums berisi 0, 1, 2",
    "output": "Array terurut",
    "constraints": [
      "0 <= panjang <= 300"
    ],
    "hint": "Tiga pointer: low, mid, high (algoritma Dutch National Flag).",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "sortColors",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            2,
            0,
            2,
            1,
            1,
            0
          ]
        ],
        "expected": [
          0,
          0,
          1,
          1,
          2,
          2
        ]
      },
      {
        "args": [
          [
            2,
            0,
            1
          ]
        ],
        "expected": [
          0,
          1,
          2
        ]
      },
      {
        "args": [
          [
            0
          ]
        ],
        "expected": [
          0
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
            1,
            1,
            1
          ]
        ],
        "expected": [
          1,
          1,
          1
        ]
      },
      {
        "args": [
          [
            2,
            2,
            1,
            1,
            0,
            0
          ]
        ],
        "expected": [
          0,
          0,
          1,
          1,
          2,
          2
        ]
      }
    ],
    "solution": {
      "javascript": "function sortColors(nums) {\n  const a = [...nums];\n  let low = 0, mid = 0, high = a.length - 1;\n  while (mid <= high) {\n    if (a[mid] === 0) { [a[low], a[mid]] = [a[mid], a[low]]; low++; mid++; }\n    else if (a[mid] === 1) mid++;\n    else { [a[mid], a[high]] = [a[high], a[mid]]; high--; }\n  }\n  return a;\n}",
      "python": "def sortColors(nums):\n    a = list(nums)\n    low, mid, high = 0, 0, len(a) - 1\n    while mid <= high:\n        if a[mid] == 0:\n            a[low], a[mid] = a[mid], a[low]\n            low += 1\n            mid += 1\n        elif a[mid] == 1:\n            mid += 1\n        else:\n            a[mid], a[high] = a[high], a[mid]\n            high -= 1\n    return a"
    }
  },
  {
    "id": "best-time-stock",
    "title": "Best Time to Buy and Sell Stock",
    "difficulty": "Easy",
    "category": "Array",
    "description": "prices[i] adalah harga saham pada hari ke-i. Beli pada satu hari lalu jual pada hari setelahnya. Kembalikan keuntungan maksimum (0 jika tidak ada keuntungan).",
    "input": "Array prices",
    "output": "Keuntungan maksimum",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Simpan harga terendah sejauh ini sambil menghitung selisih.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "maxProfit",
    "params": [
      "prices"
    ],
    "tests": [
      {
        "args": [
          [
            7,
            1,
            5,
            3,
            6,
            4
          ]
        ],
        "expected": 5
      },
      {
        "args": [
          [
            7,
            6,
            4,
            3,
            1
          ]
        ],
        "expected": 0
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
            5
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            2,
            4,
            1
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            3,
            2,
            6,
            5,
            0,
            3
          ]
        ],
        "expected": 4
      }
    ],
    "solution": {
      "javascript": "function maxProfit(prices) {\n  let low = Infinity, best = 0;\n  for (const p of prices) {\n    low = Math.min(low, p);\n    best = Math.max(best, p - low);\n  }\n  return best;\n}",
      "python": "def maxProfit(prices):\n    low, best = float('inf'), 0\n    for p in prices:\n        low = min(low, p)\n        best = max(best, p - low)\n    return best"
    }
  },
  {
    "id": "max-product-subarray",
    "title": "Maximum Product Subarray",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Cari hasil kali terbesar dari sebuah subarray berurutan (minimal satu elemen). Array boleh berisi negatif dan nol.",
    "input": "Array nums",
    "output": "Hasil kali terbesar",
    "constraints": [
      "1 <= panjang <= 2 * 10^4"
    ],
    "hint": "Simpan hasil kali maksimum DAN minimum di tiap posisi, karena negatif x negatif = positif.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "maxProductSubarray",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            2,
            3,
            -2,
            4
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          [
            -2,
            0,
            -1
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            -2
          ]
        ],
        "expected": -2
      },
      {
        "args": [
          [
            -2,
            3,
            -4
          ]
        ],
        "expected": 24
      },
      {
        "args": [
          [
            0,
            2
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            2,
            -5,
            -2,
            -4,
            3
          ]
        ],
        "expected": 24
      },
      {
        "args": [
          [
            -1,
            -1
          ]
        ],
        "expected": 1
      }
    ],
    "solution": {
      "javascript": "function maxProductSubarray(nums) {\n  let curMax = nums[0], curMin = nums[0], best = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    const x = nums[i];\n    const candidates = [x, curMax * x, curMin * x];\n    curMax = Math.max(...candidates);\n    curMin = Math.min(...candidates);\n    best = Math.max(best, curMax);\n  }\n  return best;\n}",
      "python": "def maxProductSubarray(nums):\n    cur_max = cur_min = best = nums[0]\n    for x in nums[1:]:\n        candidates = (x, cur_max * x, cur_min * x)\n        cur_max, cur_min = max(candidates), min(candidates)\n        best = max(best, cur_max)\n    return best"
    }
  },
  {
    "id": "search-rotated-array",
    "title": "Search in Rotated Sorted Array",
    "difficulty": "Medium",
    "category": "Binary Search",
    "description": "Array terurut menaik (nilai unik) telah diputar pada suatu titik, misalnya [4,5,6,7,0,1,2]. Kembalikan indeks target, atau -1 jika tidak ada. Wajib O(log n).",
    "input": "Array nums dan target",
    "output": "Indeks atau -1",
    "constraints": [
      "0 <= panjang <= 5000",
      "Nilai unik"
    ],
    "hint": "Pada binary search, salah satu setengah selalu terurut. Cek apakah target ada di setengah itu.",
    "time": "O(log n)",
    "space": "O(1)",
    "fn": "searchRotated",
    "params": [
      "nums",
      "target"
    ],
    "tests": [
      {
        "args": [
          [
            4,
            5,
            6,
            7,
            0,
            1,
            2
          ],
          0
        ],
        "expected": 4
      },
      {
        "args": [
          [
            4,
            5,
            6,
            7,
            0,
            1,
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
        "expected": -1
      },
      {
        "args": [
          [
            1
          ],
          1
        ],
        "expected": 0
      },
      {
        "args": [
          [],
          5
        ],
        "expected": -1
      },
      {
        "args": [
          [
            3,
            1
          ],
          1
        ],
        "expected": 1
      },
      {
        "args": [
          [
            5,
            1,
            3
          ],
          5
        ],
        "expected": 0
      },
      {
        "args": [
          [
            6,
            7,
            8,
            1,
            2,
            3,
            4,
            5
          ],
          8
        ],
        "expected": 2
      }
    ],
    "solution": {
      "javascript": "function searchRotated(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[lo] <= nums[mid]) {\n      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;\n    } else {\n      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;\n    }\n  }\n  return -1;\n}",
      "python": "def searchRotated(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[lo] <= nums[mid]:\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1\n            else:\n                lo = mid + 1\n        else:\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return -1"
    }
  },
  {
    "id": "find-duplicate-number",
    "title": "Find the Duplicate Number",
    "difficulty": "Medium",
    "category": "Array",
    "description": "Array berisi n + 1 angka dari rentang 1..n, dan tepat satu angka muncul lebih dari sekali. Temukan angka itu tanpa mengubah array dan dengan memori tambahan O(1).",
    "input": "Array nums",
    "output": "Angka duplikat",
    "constraints": [
      "2 <= panjang <= 10^5"
    ],
    "hint": "Perlakukan nilai sebagai penunjuk indeks: ini membentuk siklus. Pakai Floyd (tortoise and hare).",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "findDuplicate",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            3,
            4,
            2,
            2
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            3,
            1,
            3,
            4,
            2
          ]
        ],
        "expected": 3
      },
      {
        "args": [
          [
            1,
            1
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            2,
            2,
            2,
            2,
            2
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            1,
            4,
            4,
            2,
            4
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            2,
            5,
            9,
            6,
            9,
            3,
            8,
            9,
            7,
            1
          ]
        ],
        "expected": 9
      }
    ],
    "solution": {
      "javascript": "function findDuplicate(nums) {\n  let slow = nums[0], fast = nums[0];\n  do {\n    slow = nums[slow];\n    fast = nums[nums[fast]];\n  } while (slow !== fast);\n  slow = nums[0];\n  while (slow !== fast) {\n    slow = nums[slow];\n    fast = nums[fast];\n  }\n  return slow;\n}",
      "python": "def findDuplicate(nums):\n    slow = fast = nums[0]\n    while True:\n        slow = nums[slow]\n        fast = nums[nums[fast]]\n        if slow == fast:\n            break\n    slow = nums[0]\n    while slow != fast:\n        slow = nums[slow]\n        fast = nums[fast]\n    return slow"
    }
  },
  {
    "id": "first-missing-positive",
    "title": "First Missing Positive",
    "difficulty": "Hard",
    "category": "Array",
    "description": "Temukan bilangan bulat positif terkecil yang tidak ada di array. Wajib O(n) waktu dan O(1) memori tambahan (boleh memodifikasi salinan array).",
    "input": "Array nums",
    "output": "Bilangan positif terkecil yang hilang",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Letakkan tiap nilai x (1..n) di indeks x - 1 dengan menukar, lalu cari posisi pertama yang salah.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "firstMissingPositive",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            0
          ]
        ],
        "expected": 3
      },
      {
        "args": [
          [
            3,
            4,
            -1,
            1
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            7,
            8,
            9,
            11,
            12
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          []
        ],
        "expected": 1
      },
      {
        "args": [
          [
            1
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            2,
            1
          ]
        ],
        "expected": 3
      },
      {
        "args": [
          [
            1,
            1,
            2,
            2
          ]
        ],
        "expected": 3
      },
      {
        "args": [
          [
            2,
            3,
            4
          ]
        ],
        "expected": 1
      }
    ],
    "solution": {
      "javascript": "function firstMissingPositive(nums) {\n  const a = [...nums];\n  const n = a.length;\n  for (let i = 0; i < n; i++) {\n    while (a[i] > 0 && a[i] <= n && a[a[i] - 1] !== a[i]) {\n      const j = a[i] - 1;\n      [a[i], a[j]] = [a[j], a[i]];\n    }\n  }\n  for (let i = 0; i < n; i++) if (a[i] !== i + 1) return i + 1;\n  return n + 1;\n}",
      "python": "def firstMissingPositive(nums):\n    a = list(nums)\n    n = len(a)\n    for i in range(n):\n        while 0 < a[i] <= n and a[a[i] - 1] != a[i]:\n            j = a[i] - 1\n            a[i], a[j] = a[j], a[i]\n    for i in range(n):\n        if a[i] != i + 1:\n            return i + 1\n    return n + 1"
    }
  },
  {
    "id": "median-two-sorted-arrays",
    "title": "Median of Two Sorted Arrays",
    "difficulty": "Hard",
    "category": "Binary Search",
    "description": "Dua array terurut a dan b. Kembalikan median gabungan keduanya. Target kompleksitas O(log(min(m, n))), bukan menggabungkan lalu mengurutkan. Setidaknya satu array tidak kosong.",
    "input": "Dua array terurut a dan b",
    "output": "Median (bisa desimal)",
    "constraints": [
      "0 <= m, n <= 1000",
      "m + n >= 1"
    ],
    "hint": "Binary search pada array yang lebih pendek untuk mencari titik partisi yang benar.",
    "time": "O(log(min(m, n)))",
    "space": "O(1)",
    "fn": "findMedianSortedArrays",
    "params": [
      "a",
      "b"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            3
          ],
          [
            2
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            1,
            2
          ],
          [
            3,
            4
          ]
        ],
        "expected": 2.5
      },
      {
        "args": [
          [],
          [
            1
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            0,
            0
          ],
          [
            0,
            0
          ]
        ],
        "expected": 0.0
      },
      {
        "args": [
          [
            2
          ],
          []
        ],
        "expected": 2
      },
      {
        "args": [
          [
            1,
            3,
            8,
            9,
            15
          ],
          [
            7,
            11,
            18,
            19,
            21,
            25
          ]
        ],
        "expected": 11
      },
      {
        "args": [
          [
            -5,
            3,
            6,
            12,
            15
          ],
          [
            -12,
            -10,
            -6,
            -3,
            4,
            10
          ]
        ],
        "expected": 3
      }
    ],
    "solution": {
      "javascript": "function findMedianSortedArrays(a, b) {\n  if (a.length > b.length) [a, b] = [b, a];\n  const m = a.length, n = b.length;\n  let lo = 0, hi = m;\n  while (lo <= hi) {\n    const i = (lo + hi) >> 1;\n    const j = ((m + n + 1) >> 1) - i;\n    const aL = i === 0 ? -Infinity : a[i - 1];\n    const aR = i === m ? Infinity : a[i];\n    const bL = j === 0 ? -Infinity : b[j - 1];\n    const bR = j === n ? Infinity : b[j];\n    if (aL <= bR && bL <= aR) {\n      const left = Math.max(aL, bL);\n      if ((m + n) % 2 === 1) return left;\n      return (left + Math.min(aR, bR)) / 2;\n    }\n    if (aL > bR) hi = i - 1; else lo = i + 1;\n  }\n  return 0;\n}",
      "python": "def findMedianSortedArrays(a, b):\n    if len(a) > len(b):\n        a, b = b, a\n    m, n = len(a), len(b)\n    lo, hi = 0, m\n    while lo <= hi:\n        i = (lo + hi) // 2\n        j = (m + n + 1) // 2 - i\n        a_l = float('-inf') if i == 0 else a[i - 1]\n        a_r = float('inf') if i == m else a[i]\n        b_l = float('-inf') if j == 0 else b[j - 1]\n        b_r = float('inf') if j == n else b[j]\n        if a_l <= b_r and b_l <= a_r:\n            left = max(a_l, b_l)\n            if (m + n) % 2 == 1:\n                return left\n            return (left + min(a_r, b_r)) / 2\n        if a_l > b_r:\n            hi = i - 1\n        else:\n            lo = i + 1\n    return 0"
    }
  },
  {
    "id": "spiral-matrix",
    "title": "Spiral Matrix",
    "difficulty": "Medium",
    "category": "Matrix",
    "description": "Kembalikan semua elemen matriks berurutan secara spiral: kanan, bawah, kiri, atas, lalu ke dalam.",
    "input": "Matriks m x n",
    "output": "Array elemen urutan spiral",
    "constraints": [
      "0 <= m, n <= 10"
    ],
    "hint": "Pertahankan empat batas (top, bottom, left, right) dan persempit setelah tiap sisi.",
    "time": "O(m * n)",
    "space": "O(1) tambahan",
    "fn": "spiralOrder",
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
            ],
            [
              7,
              8,
              9
            ]
          ]
        ],
        "expected": [
          1,
          2,
          3,
          6,
          9,
          8,
          7,
          4,
          5
        ]
      },
      {
        "args": [
          [
            [
              1,
              2,
              3,
              4
            ],
            [
              5,
              6,
              7,
              8
            ],
            [
              9,
              10,
              11,
              12
            ]
          ]
        ],
        "expected": [
          1,
          2,
          3,
          4,
          8,
          12,
          11,
          10,
          9,
          5,
          6,
          7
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
          1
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
            [
              1,
              2
            ],
            [
              3,
              4
            ],
            [
              5,
              6
            ]
          ]
        ],
        "expected": [
          1,
          2,
          4,
          6,
          5,
          3
        ]
      },
      {
        "args": [
          [
            [
              1
            ],
            [
              2
            ],
            [
              3
            ]
          ]
        ],
        "expected": [
          1,
          2,
          3
        ]
      }
    ],
    "solution": {
      "javascript": "function spiralOrder(matrix) {\n  const res = [];\n  if (!matrix.length) return res;\n  let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;\n  while (top <= bottom && left <= right) {\n    for (let c = left; c <= right; c++) res.push(matrix[top][c]);\n    top++;\n    for (let r = top; r <= bottom; r++) res.push(matrix[r][right]);\n    right--;\n    if (top <= bottom) { for (let c = right; c >= left; c--) res.push(matrix[bottom][c]); bottom--; }\n    if (left <= right) { for (let r = bottom; r >= top; r--) res.push(matrix[r][left]); left++; }\n  }\n  return res;\n}",
      "python": "def spiralOrder(matrix):\n    res = []\n    if not matrix:\n        return res\n    top, bottom, left, right = 0, len(matrix) - 1, 0, len(matrix[0]) - 1\n    while top <= bottom and left <= right:\n        for c in range(left, right + 1):\n            res.append(matrix[top][c])\n        top += 1\n        for r in range(top, bottom + 1):\n            res.append(matrix[r][right])\n        right -= 1\n        if top <= bottom:\n            for c in range(right, left - 1, -1):\n                res.append(matrix[bottom][c])\n            bottom -= 1\n        if left <= right:\n            for r in range(bottom, top - 1, -1):\n                res.append(matrix[r][left])\n            left += 1\n    return res"
    }
  },
  {
    "id": "rotate-matrix",
    "title": "Rotate Matrix 90 Degrees",
    "difficulty": "Medium",
    "category": "Matrix",
    "description": "Putar matriks persegi n x n sebesar 90 derajat searah jarum jam dan kembalikan matriks hasil.",
    "input": "Matriks persegi",
    "output": "Matriks hasil rotasi",
    "constraints": [
      "0 <= n <= 20"
    ],
    "hint": "Transpose lalu balik tiap baris.",
    "time": "O(n^2)",
    "space": "O(n^2)",
    "fn": "rotateMatrix",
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
            ],
            [
              7,
              8,
              9
            ]
          ]
        ],
        "expected": [
          [
            7,
            4,
            1
          ],
          [
            8,
            5,
            2
          ],
          [
            9,
            6,
            3
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              2
            ],
            [
              3,
              4
            ]
          ]
        ],
        "expected": [
          [
            3,
            1
          ],
          [
            4,
            2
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
            [
              5,
              1,
              9,
              11
            ],
            [
              2,
              4,
              8,
              10
            ],
            [
              13,
              3,
              6,
              7
            ],
            [
              15,
              14,
              12,
              16
            ]
          ]
        ],
        "expected": [
          [
            15,
            13,
            2,
            5
          ],
          [
            14,
            3,
            4,
            1
          ],
          [
            12,
            6,
            8,
            9
          ],
          [
            16,
            7,
            10,
            11
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function rotateMatrix(matrix) {\n  const n = matrix.length;\n  const res = Array.from({ length: n }, () => new Array(n));\n  for (let r = 0; r < n; r++) {\n    for (let c = 0; c < n; c++) res[c][n - 1 - r] = matrix[r][c];\n  }\n  return res;\n}",
      "python": "def rotateMatrix(matrix):\n    n = len(matrix)\n    res = [[0] * n for _ in range(n)]\n    for r in range(n):\n        for c in range(n):\n            res[c][n - 1 - r] = matrix[r][c]\n    return res"
    }
  },
  {
    "id": "longest-palindromic-substring",
    "title": "Longest Palindromic Substring",
    "difficulty": "Medium",
    "category": "String",
    "description": "Kembalikan substring palindrom terpanjang dari s. Jika ada beberapa dengan panjang sama, kembalikan yang paling kiri.",
    "input": "String s",
    "output": "Substring palindrom",
    "constraints": [
      "1 <= panjang <= 1000"
    ],
    "hint": "Expand around center: untuk tiap posisi, coba pusat ganjil dan pusat genap.",
    "time": "O(n^2)",
    "space": "O(1)",
    "fn": "longestPalindrome",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "babad"
        ],
        "expected": "bab"
      },
      {
        "args": [
          "cbbd"
        ],
        "expected": "bb"
      },
      {
        "args": [
          "a"
        ],
        "expected": "a"
      },
      {
        "args": [
          "abacdfgdcaba"
        ],
        "expected": "aba"
      },
      {
        "args": [
          "forgeeksskeegfor"
        ],
        "expected": "geeksskeeg"
      },
      {
        "args": [
          "abc"
        ],
        "expected": "a"
      },
      {
        "args": [
          "racecarannakayak"
        ],
        "expected": "racecar"
      }
    ],
    "solution": {
      "javascript": "function longestPalindrome(s) {\n  let start = 0, bestLen = 0;\n  const expand = (l, r) => {\n    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }\n    return [l + 1, r - l - 1];\n  };\n  for (let i = 0; i < s.length; i++) {\n    for (const [from, len] of [expand(i, i), expand(i, i + 1)]) {\n      if (len > bestLen) { bestLen = len; start = from; }\n    }\n  }\n  return s.slice(start, start + bestLen);\n}",
      "python": "def longestPalindrome(s):\n    start, best_len = 0, 0\n\n    def expand(l, r):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            l -= 1\n            r += 1\n        return l + 1, r - l - 1\n\n    for i in range(len(s)):\n        for frm, length in (expand(i, i), expand(i, i + 1)):\n            if length > best_len:\n                best_len, start = length, frm\n    return s[start:start + best_len]"
    }
  },
  {
    "id": "minimum-window-substring",
    "title": "Minimum Window Substring",
    "difficulty": "Hard",
    "category": "Sliding Window",
    "description": "Cari substring terpendek dari s yang memuat semua karakter t (termasuk jumlah duplikatnya). Jika ada beberapa dengan panjang sama, ambil yang paling kiri. Kembalikan string kosong jika tidak ada.",
    "input": "String s dan t",
    "output": "Substring terpendek atau \"\"",
    "constraints": [
      "0 <= panjang s, t <= 10^5"
    ],
    "hint": "Sliding window dengan penghitung karakter yang masih kurang. Perlebar kanan sampai valid, lalu persempit kiri.",
    "time": "O(n)",
    "space": "O(k)",
    "fn": "minWindow",
    "params": [
      "s",
      "t"
    ],
    "tests": [
      {
        "args": [
          "ADOBECODEBANC",
          "ABC"
        ],
        "expected": "BANC"
      },
      {
        "args": [
          "a",
          "a"
        ],
        "expected": "a"
      },
      {
        "args": [
          "a",
          "aa"
        ],
        "expected": ""
      },
      {
        "args": [
          "aa",
          "aa"
        ],
        "expected": "aa"
      },
      {
        "args": [
          "ab",
          "b"
        ],
        "expected": "b"
      },
      {
        "args": [
          "abcabdebac",
          "cda"
        ],
        "expected": "cabd"
      },
      {
        "args": [
          "xyz",
          ""
        ],
        "expected": ""
      }
    ],
    "solution": {
      "javascript": "function minWindow(s, t) {\n  if (!t.length) return '';\n  const need = new Map();\n  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);\n  let missing = t.length, left = 0, bestStart = 0, bestLen = Infinity;\n  for (let right = 0; right < s.length; right++) {\n    const ch = s[right];\n    if ((need.get(ch) || 0) > 0) missing--;\n    need.set(ch, (need.get(ch) || 0) - 1);\n    while (missing === 0) {\n      if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }\n      const l = s[left];\n      need.set(l, need.get(l) + 1);\n      if (need.get(l) > 0) missing++;\n      left++;\n    }\n  }\n  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen);\n}",
      "python": "def minWindow(s, t):\n    if not t:\n        return ''\n    need = {}\n    for ch in t:\n        need[ch] = need.get(ch, 0) + 1\n    missing, left = len(t), 0\n    best_start, best_len = 0, float('inf')\n    for right, ch in enumerate(s):\n        if need.get(ch, 0) > 0:\n            missing -= 1\n        need[ch] = need.get(ch, 0) - 1\n        while missing == 0:\n            if right - left + 1 < best_len:\n                best_len, best_start = right - left + 1, left\n            l = s[left]\n            need[l] += 1\n            if need[l] > 0:\n                missing += 1\n            left += 1\n    return '' if best_len == float('inf') else s[best_start:best_start + best_len]"
    }
  },
  {
    "id": "longest-common-prefix",
    "title": "Longest Common Prefix",
    "difficulty": "Easy",
    "category": "String",
    "description": "Kembalikan awalan (prefix) terpanjang yang dimiliki semua string dalam array. Jika tidak ada, kembalikan string kosong.",
    "input": "Array string words",
    "output": "String prefix",
    "constraints": [
      "0 <= jumlah <= 200"
    ],
    "hint": "Ambil kata pertama sebagai kandidat lalu persingkat sampai semua kata cocok.",
    "time": "O(n * k)",
    "space": "O(1)",
    "fn": "longestCommonPrefix",
    "params": [
      "words"
    ],
    "tests": [
      {
        "args": [
          [
            "flower",
            "flow",
            "flight"
          ]
        ],
        "expected": "fl"
      },
      {
        "args": [
          [
            "dog",
            "racecar",
            "car"
          ]
        ],
        "expected": ""
      },
      {
        "args": [
          []
        ],
        "expected": ""
      },
      {
        "args": [
          [
            "alone"
          ]
        ],
        "expected": "alone"
      },
      {
        "args": [
          [
            "interview",
            "internet",
            "internal",
            "interval"
          ]
        ],
        "expected": "inter"
      },
      {
        "args": [
          [
            "",
            "abc"
          ]
        ],
        "expected": ""
      },
      {
        "args": [
          [
            "ab",
            "ab"
          ]
        ],
        "expected": "ab"
      }
    ],
    "solution": {
      "javascript": "function longestCommonPrefix(words) {\n  if (!words.length) return '';\n  let prefix = words[0];\n  for (const w of words) {\n    while (!w.startsWith(prefix)) prefix = prefix.slice(0, -1);\n  }\n  return prefix;\n}",
      "python": "def longestCommonPrefix(words):\n    if not words:\n        return ''\n    prefix = words[0]\n    for w in words:\n        while not w.startswith(prefix):\n            prefix = prefix[:-1]\n    return prefix"
    }
  },
  {
    "id": "string-compression",
    "title": "String Compression",
    "difficulty": "Medium",
    "category": "String",
    "description": "Kompres string dengan mengganti huruf berulang menjadi huruf + jumlah (contoh \"aabcccccaaa\" menjadi \"a2b1c5a3\"). Jika hasil kompresi tidak lebih pendek dari aslinya, kembalikan string asli.",
    "input": "String s",
    "output": "String hasil",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Hitung panjang tiap run huruf yang sama. Bandingkan panjang akhir dengan aslinya.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "compressString",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "aabcccccaaa"
        ],
        "expected": "a2b1c5a3"
      },
      {
        "args": [
          "abc"
        ],
        "expected": "abc"
      },
      {
        "args": [
          ""
        ],
        "expected": ""
      },
      {
        "args": [
          "aaaa"
        ],
        "expected": "a4"
      },
      {
        "args": [
          "aabb"
        ],
        "expected": "aabb"
      },
      {
        "args": [
          "abbbbbbbbbbbb"
        ],
        "expected": "a1b12"
      },
      {
        "args": [
          "a"
        ],
        "expected": "a"
      }
    ],
    "solution": {
      "javascript": "function compressString(s) {\n  const parts = [];\n  let i = 0;\n  while (i < s.length) {\n    let j = i;\n    while (j < s.length && s[j] === s[i]) j++;\n    parts.push(s[i] + (j - i));\n    i = j;\n  }\n  const out = parts.join('');\n  return out.length < s.length ? out : s;\n}",
      "python": "def compressString(s):\n    parts = []\n    i = 0\n    while i < len(s):\n        j = i\n        while j < len(s) and s[j] == s[i]:\n            j += 1\n        parts.append(s[i] + str(j - i))\n        i = j\n    out = ''.join(parts)\n    return out if len(out) < len(s) else s"
    }
  },
  {
    "id": "roman-to-integer",
    "title": "Roman to Integer",
    "difficulty": "Easy",
    "category": "String",
    "description": "Ubah angka Romawi (I, V, X, L, C, D, M) menjadi bilangan bulat. Simbol yang lebih kecil di depan yang lebih besar berarti pengurangan (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900).",
    "input": "String romawi",
    "output": "Bilangan bulat",
    "constraints": [
      "1 <= panjang <= 15",
      "Input valid, nilai 1..3999"
    ],
    "hint": "Jika nilai saat ini lebih kecil dari nilai berikutnya, kurangkan; selain itu, tambahkan.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "romanToInt",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "III"
        ],
        "expected": 3
      },
      {
        "args": [
          "IV"
        ],
        "expected": 4
      },
      {
        "args": [
          "IX"
        ],
        "expected": 9
      },
      {
        "args": [
          "LVIII"
        ],
        "expected": 58
      },
      {
        "args": [
          "MCMXCIV"
        ],
        "expected": 1994
      },
      {
        "args": [
          "MMMCMXCIX"
        ],
        "expected": 3999
      },
      {
        "args": [
          "XLII"
        ],
        "expected": 42
      }
    ],
    "solution": {
      "javascript": "function romanToInt(s) {\n  const v = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };\n  let total = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (i + 1 < s.length && v[s[i]] < v[s[i + 1]]) total -= v[s[i]];\n    else total += v[s[i]];\n  }\n  return total;\n}",
      "python": "def romanToInt(s):\n    v = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}\n    total = 0\n    for i, ch in enumerate(s):\n        if i + 1 < len(s) and v[ch] < v[s[i + 1]]:\n            total -= v[ch]\n        else:\n            total += v[ch]\n    return total"
    }
  },
  {
    "id": "decode-string",
    "title": "Decode String",
    "difficulty": "Medium",
    "category": "Stack",
    "description": "Dekode string berpola k[teks], artinya teks diulang k kali. Pola boleh bersarang. Contoh: \"3[a2[c]]\" menjadi \"accaccacc\". Input selalu valid.",
    "input": "String terenkode s",
    "output": "String hasil dekode",
    "constraints": [
      "1 <= panjang <= 30",
      "k antara 1 dan 300"
    ],
    "hint": "Gunakan stack: simpan (teks sebelumnya, pengali) saat bertemu \"[\", dan gabungkan saat bertemu \"]\".",
    "time": "O(panjang hasil)",
    "space": "O(panjang hasil)",
    "fn": "decodeString",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "3[a]2[bc]"
        ],
        "expected": "aaabcbc"
      },
      {
        "args": [
          "3[a2[c]]"
        ],
        "expected": "accaccacc"
      },
      {
        "args": [
          "2[abc]3[cd]ef"
        ],
        "expected": "abcabccdcdcdef"
      },
      {
        "args": [
          "abc"
        ],
        "expected": "abc"
      },
      {
        "args": [
          "10[a]"
        ],
        "expected": "aaaaaaaaaa"
      },
      {
        "args": [
          "2[a2[b2[c]]]"
        ],
        "expected": "abccbccabccbcc"
      },
      {
        "args": [
          ""
        ],
        "expected": ""
      }
    ],
    "solution": {
      "javascript": "function decodeString(s) {\n  const stack = [];\n  let cur = '', num = 0;\n  for (const ch of s) {\n    if (ch >= '0' && ch <= '9') num = num * 10 + Number(ch);\n    else if (ch === '[') { stack.push([cur, num]); cur = ''; num = 0; }\n    else if (ch === ']') { const [prev, times] = stack.pop(); cur = prev + cur.repeat(times); }\n    else cur += ch;\n  }\n  return cur;\n}",
      "python": "def decodeString(s):\n    stack = []\n    cur, num = '', 0\n    for ch in s:\n        if ch.isdigit():\n            num = num * 10 + int(ch)\n        elif ch == '[':\n            stack.append((cur, num))\n            cur, num = '', 0\n        elif ch == ']':\n            prev, times = stack.pop()\n            cur = prev + cur * times\n        else:\n            cur += ch\n    return cur"
    }
  },
  {
    "id": "character-replacement",
    "title": "Longest Repeating Character Replacement",
    "difficulty": "Medium",
    "category": "Sliding Window",
    "description": "Kamu boleh mengganti paling banyak k karakter di s dengan huruf apa saja. Kembalikan panjang substring terpanjang yang hanya berisi satu jenis huruf setelah penggantian.",
    "input": "String s (huruf besar) dan k",
    "output": "Panjang terpanjang",
    "constraints": [
      "0 <= panjang <= 10^5",
      "0 <= k <= panjang"
    ],
    "hint": "Jendela valid bila (panjang jendela - frekuensi huruf terbanyak) <= k.",
    "time": "O(n)",
    "space": "O(26)",
    "fn": "characterReplacement",
    "params": [
      "s",
      "k"
    ],
    "tests": [
      {
        "args": [
          "ABAB",
          2
        ],
        "expected": 4
      },
      {
        "args": [
          "AABABBA",
          1
        ],
        "expected": 4
      },
      {
        "args": [
          "AAAA",
          0
        ],
        "expected": 4
      },
      {
        "args": [
          "ABCDE",
          1
        ],
        "expected": 2
      },
      {
        "args": [
          "",
          0
        ],
        "expected": 0
      },
      {
        "args": [
          "ABBB",
          2
        ],
        "expected": 4
      },
      {
        "args": [
          "AAABBBCCC",
          3
        ],
        "expected": 6
      }
    ],
    "solution": {
      "javascript": "function characterReplacement(s, k) {\n  const count = {};\n  let left = 0, maxFreq = 0, best = 0;\n  for (let right = 0; right < s.length; right++) {\n    count[s[right]] = (count[s[right]] || 0) + 1;\n    maxFreq = Math.max(maxFreq, count[s[right]]);\n    while (right - left + 1 - maxFreq > k) { count[s[left]]--; left++; }\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}",
      "python": "def characterReplacement(s, k):\n    count = {}\n    left = max_freq = best = 0\n    for right, ch in enumerate(s):\n        count[ch] = count.get(ch, 0) + 1\n        max_freq = max(max_freq, count[ch])\n        while right - left + 1 - max_freq > k:\n            count[s[left]] -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best"
    }
  },
  {
    "id": "permutations",
    "title": "Permutations",
    "difficulty": "Medium",
    "category": "Backtracking",
    "description": "Kembalikan semua permutasi dari array berisi angka unik. Urutkan hasil secara leksikografis (urutan kamus).",
    "input": "Array nums (nilai unik)",
    "output": "Array of permutasi",
    "constraints": [
      "0 <= panjang <= 6"
    ],
    "hint": "Backtracking: pilih, jelajahi, batalkan. Urutkan input dulu agar hasil otomatis terurut.",
    "time": "O(n * n!)",
    "space": "O(n)",
    "fn": "permutations",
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
        "expected": [
          [
            1,
            2,
            3
          ],
          [
            1,
            3,
            2
          ],
          [
            2,
            1,
            3
          ],
          [
            2,
            3,
            1
          ],
          [
            3,
            1,
            2
          ],
          [
            3,
            2,
            1
          ]
        ]
      },
      {
        "args": [
          [
            0,
            1
          ]
        ],
        "expected": [
          [
            0,
            1
          ],
          [
            1,
            0
          ]
        ]
      },
      {
        "args": [
          [
            1
          ]
        ],
        "expected": [
          [
            1
          ]
        ]
      },
      {
        "args": [
          []
        ],
        "expected": [
          []
        ]
      },
      {
        "args": [
          [
            3,
            1,
            2
          ]
        ],
        "expected": [
          [
            1,
            2,
            3
          ],
          [
            1,
            3,
            2
          ],
          [
            2,
            1,
            3
          ],
          [
            2,
            3,
            1
          ],
          [
            3,
            1,
            2
          ],
          [
            3,
            2,
            1
          ]
        ]
      },
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ]
        ],
        "expected": [
          [
            1,
            2,
            3,
            4
          ],
          [
            1,
            2,
            4,
            3
          ],
          [
            1,
            3,
            2,
            4
          ],
          [
            1,
            3,
            4,
            2
          ],
          [
            1,
            4,
            2,
            3
          ],
          [
            1,
            4,
            3,
            2
          ],
          [
            2,
            1,
            3,
            4
          ],
          [
            2,
            1,
            4,
            3
          ],
          [
            2,
            3,
            1,
            4
          ],
          [
            2,
            3,
            4,
            1
          ],
          [
            2,
            4,
            1,
            3
          ],
          [
            2,
            4,
            3,
            1
          ],
          [
            3,
            1,
            2,
            4
          ],
          [
            3,
            1,
            4,
            2
          ],
          [
            3,
            2,
            1,
            4
          ],
          [
            3,
            2,
            4,
            1
          ],
          [
            3,
            4,
            1,
            2
          ],
          [
            3,
            4,
            2,
            1
          ],
          [
            4,
            1,
            2,
            3
          ],
          [
            4,
            1,
            3,
            2
          ],
          [
            4,
            2,
            1,
            3
          ],
          [
            4,
            2,
            3,
            1
          ],
          [
            4,
            3,
            1,
            2
          ],
          [
            4,
            3,
            2,
            1
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function permutations(nums) {\n  const a = [...nums].sort((x, y) => x - y);\n  const res = [], cur = [], used = new Array(a.length).fill(false);\n  (function dfs() {\n    if (cur.length === a.length) { res.push([...cur]); return; }\n    for (let i = 0; i < a.length; i++) {\n      if (used[i]) continue;\n      used[i] = true; cur.push(a[i]);\n      dfs();\n      cur.pop(); used[i] = false;\n    }\n  })();\n  return res;\n}",
      "python": "def permutations(nums):\n    a = sorted(nums)\n    res, cur, used = [], [], [False] * len(a)\n\n    def dfs():\n        if len(cur) == len(a):\n            res.append(list(cur))\n            return\n        for i in range(len(a)):\n            if used[i]:\n                continue\n            used[i] = True\n            cur.append(a[i])\n            dfs()\n            cur.pop()\n            used[i] = False\n\n    dfs()\n    return res"
    }
  },
  {
    "id": "subsets",
    "title": "Subsets",
    "difficulty": "Medium",
    "category": "Backtracking",
    "description": "Kembalikan semua subset dari array berisi angka unik (termasuk subset kosong). Tiap subset diurutkan menaik, dan daftar subset diurutkan berdasarkan panjang, lalu leksikografis.",
    "input": "Array nums (nilai unik)",
    "output": "Array of subset",
    "constraints": [
      "0 <= panjang <= 10"
    ],
    "hint": "Untuk tiap panjang target, pilih elemen dengan backtracking mulai dari indeks yang lebih besar.",
    "time": "O(n * 2^n)",
    "space": "O(n)",
    "fn": "subsets",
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
        "expected": [
          [],
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            1,
            2
          ],
          [
            1,
            3
          ],
          [
            2,
            3
          ],
          [
            1,
            2,
            3
          ]
        ]
      },
      {
        "args": [
          [
            0
          ]
        ],
        "expected": [
          [],
          [
            0
          ]
        ]
      },
      {
        "args": [
          []
        ],
        "expected": [
          []
        ]
      },
      {
        "args": [
          [
            3,
            1
          ]
        ],
        "expected": [
          [],
          [
            1
          ],
          [
            3
          ],
          [
            1,
            3
          ]
        ]
      },
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ]
        ],
        "expected": [
          [],
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            4
          ],
          [
            1,
            2
          ],
          [
            1,
            3
          ],
          [
            1,
            4
          ],
          [
            2,
            3
          ],
          [
            2,
            4
          ],
          [
            3,
            4
          ],
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            4
          ],
          [
            1,
            3,
            4
          ],
          [
            2,
            3,
            4
          ],
          [
            1,
            2,
            3,
            4
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function subsets(nums) {\n  const a = [...nums].sort((x, y) => x - y);\n  const res = [];\n  for (let len = 0; len <= a.length; len++) {\n    (function dfs(start, cur) {\n      if (cur.length === len) { res.push([...cur]); return; }\n      for (let i = start; i < a.length; i++) { cur.push(a[i]); dfs(i + 1, cur); cur.pop(); }\n    })(0, []);\n  }\n  return res;\n}",
      "python": "def subsets(nums):\n    a = sorted(nums)\n    res = []\n\n    def dfs(start, cur, size):\n        if len(cur) == size:\n            res.append(list(cur))\n            return\n        for i in range(start, len(a)):\n            cur.append(a[i])\n            dfs(i + 1, cur, size)\n            cur.pop()\n\n    for size in range(len(a) + 1):\n        dfs(0, [], size)\n    return res"
    }
  },
  {
    "id": "generate-parentheses",
    "title": "Generate Parentheses",
    "difficulty": "Medium",
    "category": "Backtracking",
    "description": "Diberikan n pasang kurung, hasilkan semua kombinasi kurung yang valid. Urutkan hasil secara leksikografis (\"(\" lebih dulu dari \")\").",
    "input": "Bilangan n",
    "output": "Array string",
    "constraints": [
      "1 <= n <= 8"
    ],
    "hint": "Tambahkan \"(\" bila jumlah buka < n, dan \")\" bila jumlah tutup < jumlah buka.",
    "time": "O(4^n / sqrt(n))",
    "space": "O(n)",
    "fn": "generateParentheses",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          1
        ],
        "expected": [
          "()"
        ]
      },
      {
        "args": [
          2
        ],
        "expected": [
          "(())",
          "()()"
        ]
      },
      {
        "args": [
          3
        ],
        "expected": [
          "((()))",
          "(()())",
          "(())()",
          "()(())",
          "()()()"
        ]
      },
      {
        "args": [
          4
        ],
        "expected": [
          "(((())))",
          "((()()))",
          "((())())",
          "((()))()",
          "(()(()))",
          "(()()())",
          "(()())()",
          "(())(())",
          "(())()()",
          "()((()))",
          "()(()())",
          "()(())()",
          "()()(())",
          "()()()()"
        ]
      }
    ],
    "solution": {
      "javascript": "function generateParentheses(n) {\n  const res = [];\n  (function dfs(cur, open, close) {\n    if (cur.length === 2 * n) { res.push(cur); return; }\n    if (open < n) dfs(cur + '(', open + 1, close);\n    if (close < open) dfs(cur + ')', open, close + 1);\n  })('', 0, 0);\n  return res;\n}",
      "python": "def generateParentheses(n):\n    res = []\n\n    def dfs(cur, open_, close):\n        if len(cur) == 2 * n:\n            res.append(cur)\n            return\n        if open_ < n:\n            dfs(cur + '(', open_ + 1, close)\n        if close < open_:\n            dfs(cur + ')', open_, close + 1)\n\n    dfs('', 0, 0)\n    return res"
    }
  },
  {
    "id": "combination-sum",
    "title": "Combination Sum",
    "difficulty": "Medium",
    "category": "Backtracking",
    "description": "Diberikan kandidat angka unik positif dan target. Cari semua kombinasi unik yang jumlahnya = target. Satu angka boleh dipakai berulang kali. Tiap kombinasi menaik, dan daftar kombinasi diurutkan leksikografis.",
    "input": "Array candidates dan target",
    "output": "Array of kombinasi",
    "constraints": [
      "1 <= candidates <= 30",
      "1 <= target <= 40"
    ],
    "hint": "Urutkan kandidat. Dari indeks saat ini, boleh memilih angka yang sama lagi (rekursi dengan indeks i, bukan i + 1).",
    "time": "O(2^target)",
    "space": "O(target)",
    "fn": "combinationSum",
    "params": [
      "candidates",
      "target"
    ],
    "tests": [
      {
        "args": [
          [
            2,
            3,
            6,
            7
          ],
          7
        ],
        "expected": [
          [
            2,
            2,
            3
          ],
          [
            7
          ]
        ]
      },
      {
        "args": [
          [
            2,
            3,
            5
          ],
          8
        ],
        "expected": [
          [
            2,
            2,
            2,
            2
          ],
          [
            2,
            3,
            3
          ],
          [
            3,
            5
          ]
        ]
      },
      {
        "args": [
          [
            2
          ],
          1
        ],
        "expected": []
      },
      {
        "args": [
          [
            1
          ],
          2
        ],
        "expected": [
          [
            1,
            1
          ]
        ]
      },
      {
        "args": [
          [
            3,
            5,
            8
          ],
          11
        ],
        "expected": [
          [
            3,
            3,
            5
          ],
          [
            3,
            8
          ]
        ]
      },
      {
        "args": [
          [
            7,
            3,
            2
          ],
          18
        ],
        "expected": [
          [
            2,
            2,
            2,
            2,
            2,
            2,
            2,
            2,
            2
          ],
          [
            2,
            2,
            2,
            2,
            2,
            2,
            3,
            3
          ],
          [
            2,
            2,
            2,
            2,
            3,
            7
          ],
          [
            2,
            2,
            2,
            3,
            3,
            3,
            3
          ],
          [
            2,
            2,
            7,
            7
          ],
          [
            2,
            3,
            3,
            3,
            7
          ],
          [
            3,
            3,
            3,
            3,
            3,
            3
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function combinationSum(candidates, target) {\n  const a = [...candidates].sort((x, y) => x - y);\n  const res = [];\n  (function dfs(start, remain, cur) {\n    if (remain === 0) { res.push([...cur]); return; }\n    for (let i = start; i < a.length && a[i] <= remain; i++) {\n      cur.push(a[i]);\n      dfs(i, remain - a[i], cur);\n      cur.pop();\n    }\n  })(0, target, []);\n  return res;\n}",
      "python": "def combinationSum(candidates, target):\n    a = sorted(candidates)\n    res = []\n\n    def dfs(start, remain, cur):\n        if remain == 0:\n            res.append(list(cur))\n            return\n        i = start\n        while i < len(a) and a[i] <= remain:\n            cur.append(a[i])\n            dfs(i, remain - a[i], cur)\n            cur.pop()\n            i += 1\n\n    dfs(0, target, [])\n    return res"
    }
  },
  {
    "id": "n-queens-count",
    "title": "N-Queens (Hitung Solusi)",
    "difficulty": "Hard",
    "category": "Backtracking",
    "description": "Tempatkan n ratu pada papan catur n x n sehingga tidak ada dua ratu yang saling menyerang (baris, kolom, diagonal). Kembalikan jumlah susunan yang berbeda.",
    "input": "Bilangan n",
    "output": "Jumlah solusi",
    "constraints": [
      "1 <= n <= 9"
    ],
    "hint": "Letakkan satu ratu per baris dan catat kolom serta kedua diagonal yang sudah dipakai di set.",
    "time": "O(n!)",
    "space": "O(n)",
    "fn": "totalNQueens",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          1
        ],
        "expected": 1
      },
      {
        "args": [
          2
        ],
        "expected": 0
      },
      {
        "args": [
          3
        ],
        "expected": 0
      },
      {
        "args": [
          4
        ],
        "expected": 2
      },
      {
        "args": [
          5
        ],
        "expected": 10
      },
      {
        "args": [
          6
        ],
        "expected": 4
      },
      {
        "args": [
          8
        ],
        "expected": 92
      }
    ],
    "solution": {
      "javascript": "function totalNQueens(n) {\n  const cols = new Set(), diag1 = new Set(), diag2 = new Set();\n  let count = 0;\n  (function place(row) {\n    if (row === n) { count++; return; }\n    for (let c = 0; c < n; c++) {\n      if (cols.has(c) || diag1.has(row - c) || diag2.has(row + c)) continue;\n      cols.add(c); diag1.add(row - c); diag2.add(row + c);\n      place(row + 1);\n      cols.delete(c); diag1.delete(row - c); diag2.delete(row + c);\n    }\n  })(0);\n  return count;\n}",
      "python": "def totalNQueens(n):\n    cols, diag1, diag2 = set(), set(), set()\n    count = 0\n\n    def place(row):\n        nonlocal count\n        if row == n:\n            count += 1\n            return\n        for c in range(n):\n            if c in cols or row - c in diag1 or row + c in diag2:\n                continue\n            cols.add(c); diag1.add(row - c); diag2.add(row + c)\n            place(row + 1)\n            cols.remove(c); diag1.remove(row - c); diag2.remove(row + c)\n\n    place(0)\n    return count"
    }
  },
  {
    "id": "word-search",
    "title": "Word Search",
    "difficulty": "Medium",
    "category": "Backtracking",
    "description": "Grid huruf direpresentasikan sebagai array string. Kembalikan true jika word dapat dibentuk dari sel-sel yang bersebelahan (atas, bawah, kiri, kanan), dan satu sel tidak boleh dipakai dua kali dalam satu kata.",
    "input": "Array string board dan string word",
    "output": "Boolean",
    "constraints": [
      "1 <= baris, kolom <= 6",
      "1 <= panjang word <= 15"
    ],
    "hint": "DFS dari tiap sel yang cocok dengan huruf pertama; tandai sel yang sedang dipakai lalu batalkan.",
    "time": "O(m * n * 4^L)",
    "space": "O(L)",
    "fn": "wordSearch",
    "params": [
      "board",
      "word"
    ],
    "tests": [
      {
        "args": [
          [
            "ABCE",
            "SFCS",
            "ADEE"
          ],
          "ABCCED"
        ],
        "expected": true
      },
      {
        "args": [
          [
            "ABCE",
            "SFCS",
            "ADEE"
          ],
          "SEE"
        ],
        "expected": true
      },
      {
        "args": [
          [
            "ABCE",
            "SFCS",
            "ADEE"
          ],
          "ABCB"
        ],
        "expected": false
      },
      {
        "args": [
          [
            "A"
          ],
          "A"
        ],
        "expected": true
      },
      {
        "args": [
          [
            "AA"
          ],
          "AAA"
        ],
        "expected": false
      },
      {
        "args": [
          [
            "AB",
            "CD"
          ],
          "ACDB"
        ],
        "expected": true
      },
      {
        "args": [
          [
            "ABC",
            "DEF"
          ],
          "ADEB"
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function wordSearch(board, word) {\n  const rows = board.length, cols = board[0].length;\n  const seen = Array.from({ length: rows }, () => new Array(cols).fill(false));\n  const dfs = (r, c, i) => {\n    if (i === word.length) return true;\n    if (r < 0 || c < 0 || r >= rows || c >= cols || seen[r][c] || board[r][c] !== word[i]) return false;\n    seen[r][c] = true;\n    const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);\n    seen[r][c] = false;\n    return found;\n  };\n  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (dfs(r, c, 0)) return true;\n  return false;\n}",
      "python": "def wordSearch(board, word):\n    rows, cols = len(board), len(board[0])\n    seen = [[False] * cols for _ in range(rows)]\n\n    def dfs(r, c, i):\n        if i == len(word):\n            return True\n        if r < 0 or c < 0 or r >= rows or c >= cols or seen[r][c] or board[r][c] != word[i]:\n            return False\n        seen[r][c] = True\n        found = dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1)\n        seen[r][c] = False\n        return found\n\n    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))"
    }
  },
  {
    "id": "min-stack",
    "title": "Min Stack",
    "difficulty": "Medium",
    "category": "Stack",
    "description": "Rancang stack yang mendukung push, pop, top, dan getMin dalam O(1). Fungsi menerima daftar operasi seperti [\"push\", 5], [\"pop\"], [\"top\"], [\"getMin\"] dan mengembalikan daftar hasil tiap operasi (null untuk push dan pop).",
    "input": "Array operasi",
    "output": "Array hasil per operasi",
    "constraints": [
      "Operasi pop/top/getMin hanya dipanggil bila stack tidak kosong"
    ],
    "hint": "Simpan pasangan (nilai, minimum sampai titik itu) di setiap elemen stack.",
    "time": "O(1) per operasi",
    "space": "O(n)",
    "fn": "minStack",
    "params": [
      "ops"
    ],
    "tests": [
      {
        "args": [
          [
            [
              "push",
              -2
            ],
            [
              "push",
              0
            ],
            [
              "push",
              -3
            ],
            [
              "getMin"
            ],
            [
              "pop"
            ],
            [
              "top"
            ],
            [
              "getMin"
            ]
          ]
        ],
        "expected": [
          null,
          null,
          null,
          -3,
          null,
          0,
          -2
        ]
      },
      {
        "args": [
          [
            [
              "push",
              5
            ],
            [
              "getMin"
            ],
            [
              "push",
              3
            ],
            [
              "getMin"
            ],
            [
              "pop"
            ],
            [
              "getMin"
            ]
          ]
        ],
        "expected": [
          null,
          5,
          null,
          3,
          null,
          5
        ]
      },
      {
        "args": [
          [
            [
              "push",
              1
            ],
            [
              "top"
            ]
          ]
        ],
        "expected": [
          null,
          1
        ]
      },
      {
        "args": [
          [
            [
              "push",
              2
            ],
            [
              "push",
              2
            ],
            [
              "push",
              1
            ],
            [
              "getMin"
            ],
            [
              "pop"
            ],
            [
              "getMin"
            ],
            [
              "pop"
            ],
            [
              "getMin"
            ]
          ]
        ],
        "expected": [
          null,
          null,
          null,
          1,
          null,
          2,
          null,
          2
        ]
      },
      {
        "args": [
          []
        ],
        "expected": []
      }
    ],
    "solution": {
      "javascript": "function minStack(ops) {\n  const stack = [], out = [];\n  for (const [op, x] of ops) {\n    if (op === 'push') {\n      const min = stack.length ? Math.min(x, stack[stack.length - 1][1]) : x;\n      stack.push([x, min]); out.push(null);\n    } else if (op === 'pop') { stack.pop(); out.push(null); }\n    else if (op === 'top') out.push(stack[stack.length - 1][0]);\n    else out.push(stack[stack.length - 1][1]);\n  }\n  return out;\n}",
      "python": "def minStack(ops):\n    stack, out = [], []\n    for op in ops:\n        name = op[0]\n        if name == 'push':\n            x = op[1]\n            low = min(x, stack[-1][1]) if stack else x\n            stack.append((x, low))\n            out.append(None)\n        elif name == 'pop':\n            stack.pop()\n            out.append(None)\n        elif name == 'top':\n            out.append(stack[-1][0])\n        else:\n            out.append(stack[-1][1])\n    return out"
    }
  },
  {
    "id": "daily-temperatures",
    "title": "Daily Temperatures",
    "difficulty": "Medium",
    "category": "Stack",
    "description": "Untuk tiap hari, hitung berapa hari lagi harus menunggu sampai suhu lebih hangat. Jika tidak ada hari lebih hangat, isi dengan 0.",
    "input": "Array temperatures",
    "output": "Array jumlah hari",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Monotonic stack: simpan indeks hari yang belum menemukan hari lebih hangat.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "dailyTemperatures",
    "params": [
      "temperatures"
    ],
    "tests": [
      {
        "args": [
          [
            73,
            74,
            75,
            71,
            69,
            72,
            76,
            73
          ]
        ],
        "expected": [
          1,
          1,
          4,
          2,
          1,
          1,
          0,
          0
        ]
      },
      {
        "args": [
          [
            30,
            40,
            50,
            60
          ]
        ],
        "expected": [
          1,
          1,
          1,
          0
        ]
      },
      {
        "args": [
          [
            30,
            60,
            90
          ]
        ],
        "expected": [
          1,
          1,
          0
        ]
      },
      {
        "args": [
          [
            90,
            80,
            70
          ]
        ],
        "expected": [
          0,
          0,
          0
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
            55
          ]
        ],
        "expected": [
          0
        ]
      },
      {
        "args": [
          [
            70,
            70,
            71
          ]
        ],
        "expected": [
          2,
          1,
          0
        ]
      }
    ],
    "solution": {
      "javascript": "function dailyTemperatures(temperatures) {\n  const res = new Array(temperatures.length).fill(0);\n  const stack = [];\n  for (let i = 0; i < temperatures.length; i++) {\n    while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {\n      const j = stack.pop();\n      res[j] = i - j;\n    }\n    stack.push(i);\n  }\n  return res;\n}",
      "python": "def dailyTemperatures(temperatures):\n    res = [0] * len(temperatures)\n    stack = []\n    for i, t in enumerate(temperatures):\n        while stack and t > temperatures[stack[-1]]:\n            j = stack.pop()\n            res[j] = i - j\n        stack.append(i)\n    return res"
    }
  },
  {
    "id": "evaluate-rpn",
    "title": "Evaluate Reverse Polish Notation",
    "difficulty": "Medium",
    "category": "Stack",
    "description": "Evaluasi ekspresi dalam notasi postfix (RPN). Operator: + - * /. Pembagian bilangan bulat dibulatkan ke arah nol (7 / -3 = -2). Input selalu valid.",
    "input": "Array token string",
    "output": "Hasil evaluasi",
    "constraints": [
      "1 <= jumlah token <= 10^4"
    ],
    "hint": "Push angka ke stack; saat bertemu operator, pop dua angka (perhatikan urutan a dan b).",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "evalRPN",
    "params": [
      "tokens"
    ],
    "tests": [
      {
        "args": [
          [
            "2",
            "1",
            "+",
            "3",
            "*"
          ]
        ],
        "expected": 9
      },
      {
        "args": [
          [
            "4",
            "13",
            "5",
            "/",
            "+"
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          [
            "10",
            "6",
            "9",
            "3",
            "+",
            "-11",
            "*",
            "/",
            "*",
            "17",
            "+",
            "5",
            "+"
          ]
        ],
        "expected": 22
      },
      {
        "args": [
          [
            "7",
            "-3",
            "/"
          ]
        ],
        "expected": -2
      },
      {
        "args": [
          [
            "3",
            "-4",
            "/"
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            "5"
          ]
        ],
        "expected": 5
      },
      {
        "args": [
          [
            "18",
            "2",
            "/",
            "3",
            "-"
          ]
        ],
        "expected": 6
      }
    ],
    "solution": {
      "javascript": "function evalRPN(tokens) {\n  const stack = [];\n  for (const t of tokens) {\n    if (['+', '-', '*', '/'].includes(t)) {\n      const b = stack.pop(), a = stack.pop();\n      if (t === '+') stack.push(a + b);\n      else if (t === '-') stack.push(a - b);\n      else if (t === '*') stack.push(a * b);\n      else stack.push(Math.trunc(a / b));\n    } else stack.push(Number(t));\n  }\n  return stack[0];\n}",
      "python": "def evalRPN(tokens):\n    stack = []\n    for t in tokens:\n        if t in ('+', '-', '*', '/'):\n            b, a = stack.pop(), stack.pop()\n            if t == '+':\n                stack.append(a + b)\n            elif t == '-':\n                stack.append(a - b)\n            elif t == '*':\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))\n        else:\n            stack.append(int(t))\n    return stack[0]"
    }
  },
  {
    "id": "largest-rectangle-histogram",
    "title": "Largest Rectangle in Histogram",
    "difficulty": "Hard",
    "category": "Stack",
    "description": "Array heights adalah tinggi batang histogram (lebar tiap batang 1). Kembalikan luas persegi panjang terbesar yang bisa dibentuk di dalam histogram.",
    "input": "Array heights",
    "output": "Luas terbesar",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Monotonic stack naik. Saat batang lebih rendah datang, hitung luas untuk batang yang di-pop.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "largestRectangle",
    "params": [
      "heights"
    ],
    "tests": [
      {
        "args": [
          [
            2,
            1,
            5,
            6,
            2,
            3
          ]
        ],
        "expected": 10
      },
      {
        "args": [
          [
            2,
            4
          ]
        ],
        "expected": 4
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
          []
        ],
        "expected": 0
      },
      {
        "args": [
          [
            6,
            2,
            5,
            4,
            5,
            1,
            6
          ]
        ],
        "expected": 12
      },
      {
        "args": [
          [
            1,
            1,
            1,
            1
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            3,
            3,
            3,
            3,
            1
          ]
        ],
        "expected": 12
      }
    ],
    "solution": {
      "javascript": "function largestRectangle(heights) {\n  const stack = [];\n  let best = 0;\n  const h = [...heights, 0];\n  for (let i = 0; i < h.length; i++) {\n    while (stack.length && h[i] < h[stack[stack.length - 1]]) {\n      const height = h[stack.pop()];\n      const left = stack.length ? stack[stack.length - 1] : -1;\n      best = Math.max(best, height * (i - left - 1));\n    }\n    stack.push(i);\n  }\n  return best;\n}",
      "python": "def largestRectangle(heights):\n    stack = []\n    best = 0\n    h = list(heights) + [0]\n    for i, cur in enumerate(h):\n        while stack and cur < h[stack[-1]]:\n            height = h[stack.pop()]\n            left = stack[-1] if stack else -1\n            best = max(best, height * (i - left - 1))\n        stack.append(i)\n    return best"
    }
  },
  {
    "id": "lru-cache",
    "title": "LRU Cache",
    "difficulty": "Hard",
    "category": "Design",
    "description": "Rancang LRU (Least Recently Used) cache dengan kapasitas tetap. Fungsi menerima kapasitas dan daftar operasi [\"put\", key, value] atau [\"get\", key]. get mengembalikan nilai atau -1 bila tidak ada; put mengembalikan null. Jika melebihi kapasitas, buang entri yang paling lama tidak dipakai. get dan put sama-sama dianggap \"memakai\".",
    "input": "Bilangan capacity dan array operasi",
    "output": "Array hasil per operasi",
    "constraints": [
      "1 <= capacity <= 3000"
    ],
    "hint": "Gabungkan hash map dengan urutan pemakaian (Map JavaScript mempertahankan urutan sisip; Python punya OrderedDict).",
    "time": "O(1) per operasi",
    "space": "O(capacity)",
    "fn": "lruCache",
    "params": [
      "capacity",
      "ops"
    ],
    "tests": [
      {
        "args": [
          2,
          [
            [
              "put",
              1,
              1
            ],
            [
              "put",
              2,
              2
            ],
            [
              "get",
              1
            ],
            [
              "put",
              3,
              3
            ],
            [
              "get",
              2
            ],
            [
              "put",
              4,
              4
            ],
            [
              "get",
              1
            ],
            [
              "get",
              3
            ],
            [
              "get",
              4
            ]
          ]
        ],
        "expected": [
          null,
          null,
          1,
          null,
          -1,
          null,
          -1,
          3,
          4
        ]
      },
      {
        "args": [
          1,
          [
            [
              "put",
              1,
              1
            ],
            [
              "put",
              2,
              2
            ],
            [
              "get",
              1
            ],
            [
              "get",
              2
            ]
          ]
        ],
        "expected": [
          null,
          null,
          -1,
          2
        ]
      },
      {
        "args": [
          2,
          [
            [
              "put",
              1,
              1
            ],
            [
              "put",
              2,
              2
            ],
            [
              "put",
              1,
              10
            ],
            [
              "put",
              3,
              3
            ],
            [
              "get",
              2
            ],
            [
              "get",
              1
            ]
          ]
        ],
        "expected": [
          null,
          null,
          null,
          null,
          -1,
          10
        ]
      },
      {
        "args": [
          2,
          [
            [
              "get",
              5
            ]
          ]
        ],
        "expected": [
          -1
        ]
      },
      {
        "args": [
          3,
          [
            [
              "put",
              1,
              1
            ],
            [
              "put",
              2,
              2
            ],
            [
              "put",
              3,
              3
            ],
            [
              "get",
              1
            ],
            [
              "put",
              4,
              4
            ],
            [
              "get",
              2
            ],
            [
              "get",
              3
            ]
          ]
        ],
        "expected": [
          null,
          null,
          null,
          1,
          null,
          -1,
          3
        ]
      }
    ],
    "solution": {
      "javascript": "function lruCache(capacity, ops) {\n  const cache = new Map(), out = [];\n  for (const [op, key, value] of ops) {\n    if (op === 'get') {\n      if (!cache.has(key)) { out.push(-1); continue; }\n      const v = cache.get(key);\n      cache.delete(key); cache.set(key, v);\n      out.push(v);\n    } else {\n      if (cache.has(key)) cache.delete(key);\n      else if (cache.size === capacity) cache.delete(cache.keys().next().value);\n      cache.set(key, value);\n      out.push(null);\n    }\n  }\n  return out;\n}",
      "python": "from collections import OrderedDict\n\ndef lruCache(capacity, ops):\n    cache = OrderedDict()\n    out = []\n    for op in ops:\n        if op[0] == 'get':\n            key = op[1]\n            if key not in cache:\n                out.append(-1)\n                continue\n            cache.move_to_end(key)\n            out.append(cache[key])\n        else:\n            key, value = op[1], op[2]\n            if key in cache:\n                cache.move_to_end(key)\n            elif len(cache) == capacity:\n                cache.popitem(last=False)\n            cache[key] = value\n            out.append(None)\n    return out"
    }
  },
  {
    "id": "sliding-window-maximum",
    "title": "Sliding Window Maximum",
    "difficulty": "Hard",
    "category": "Sliding Window",
    "description": "Jendela berukuran k bergeser dari kiri ke kanan pada array nums. Kembalikan nilai maksimum pada setiap posisi jendela.",
    "input": "Array nums dan ukuran jendela k",
    "output": "Array maksimum tiap jendela",
    "constraints": [
      "0 <= panjang <= 10^5",
      "1 <= k <= panjang (bila array tidak kosong)"
    ],
    "hint": "Deque monotonik menurun yang menyimpan indeks; buang indeks yang sudah keluar dari jendela.",
    "time": "O(n)",
    "space": "O(k)",
    "fn": "maxSlidingWindow",
    "params": [
      "nums",
      "k"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            3,
            -1,
            -3,
            5,
            3,
            6,
            7
          ],
          3
        ],
        "expected": [
          3,
          3,
          5,
          5,
          6,
          7
        ]
      },
      {
        "args": [
          [
            1
          ],
          1
        ],
        "expected": [
          1
        ]
      },
      {
        "args": [
          [
            1,
            -1
          ],
          1
        ],
        "expected": [
          1,
          -1
        ]
      },
      {
        "args": [
          [
            9,
            11
          ],
          2
        ],
        "expected": [
          11
        ]
      },
      {
        "args": [
          [
            4,
            3,
            2,
            1
          ],
          2
        ],
        "expected": [
          4,
          3,
          2
        ]
      },
      {
        "args": [
          [],
          3
        ],
        "expected": []
      },
      {
        "args": [
          [
            7,
            2,
            4
          ],
          2
        ],
        "expected": [
          7,
          4
        ]
      },
      {
        "args": [
          [
            1,
            3,
            1,
            2,
            0,
            5
          ],
          3
        ],
        "expected": [
          3,
          3,
          2,
          5
        ]
      }
    ],
    "solution": {
      "javascript": "function maxSlidingWindow(nums, k) {\n  const dq = [], res = [];\n  let head = 0;\n  for (let i = 0; i < nums.length; i++) {\n    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();\n    dq.push(i);\n    if (dq[head] <= i - k) head++;\n    if (i >= k - 1) res.push(nums[dq[head]]);\n  }\n  return res;\n}",
      "python": "from collections import deque\n\ndef maxSlidingWindow(nums, k):\n    dq, res = deque(), []\n    for i, x in enumerate(nums):\n        while dq and nums[dq[-1]] <= x:\n            dq.pop()\n        dq.append(i)\n        if dq[0] <= i - k:\n            dq.popleft()\n        if i >= k - 1:\n            res.append(nums[dq[0]])\n    return res"
    }
  },
  {
    "id": "merge-two-sorted-lists",
    "title": "Merge Two Sorted Lists",
    "difficulty": "Easy",
    "category": "Linked List",
    "description": "Gabungkan dua linked list terurut menjadi satu linked list terurut. Node berbentuk {value, next} (Python: dict); list kosong adalah null/None. Kembalikan head hasil.",
    "input": "Dua head (node atau null/None)",
    "output": "Head list hasil",
    "constraints": [
      "0 <= panjang tiap list <= 50"
    ],
    "hint": "Pakai dummy node dan dua pointer yang selalu mengambil nilai terkecil.",
    "time": "O(n + m)",
    "space": "O(1)",
    "fn": "mergeTwoLists",
    "params": [
      "a",
      "b"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 4,
                "next": null
              }
            }
          },
          {
            "value": 1,
            "next": {
              "value": 3,
              "next": {
                "value": 4,
                "next": null
              }
            }
          }
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 3,
                "next": {
                  "value": 4,
                  "next": {
                    "value": 4,
                    "next": null
                  }
                }
              }
            }
          }
        }
      },
      {
        "args": [
          null,
          null
        ],
        "expected": null
      },
      {
        "args": [
          null,
          {
            "value": 0,
            "next": null
          }
        ],
        "expected": {
          "value": 0,
          "next": null
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": null
          },
          {
            "value": 2,
            "next": null
          }
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 2,
            "next": null
          }
        }
      },
      {
        "args": [
          {
            "value": 5,
            "next": {
              "value": 6,
              "next": null
            }
          },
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
          "value": 1,
          "next": {
            "value": 2,
            "next": {
              "value": 3,
              "next": {
                "value": 5,
                "next": {
                  "value": 6,
                  "next": null
                }
              }
            }
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 1,
              "next": null
            }
          },
          {
            "value": 1,
            "next": {
              "value": 1,
              "next": null
            }
          }
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 1,
            "next": {
              "value": 1,
              "next": {
                "value": 1,
                "next": null
              }
            }
          }
        }
      }
    ],
    "solution": {
      "javascript": "function mergeTwoLists(a, b) {\n  const dummy = { value: 0, next: null };\n  let tail = dummy;\n  while (a && b) {\n    if (a.value <= b.value) { tail.next = a; a = a.next; }\n    else { tail.next = b; b = b.next; }\n    tail = tail.next;\n  }\n  tail.next = a || b;\n  return dummy.next;\n}",
      "python": "def mergeTwoLists(a, b):\n    dummy = {'value': 0, 'next': None}\n    tail = dummy\n    while a and b:\n        if a['value'] <= b['value']:\n            tail['next'], a = a, a['next']\n        else:\n            tail['next'], b = b, b['next']\n        tail = tail['next']\n    tail['next'] = a or b\n    return dummy['next']"
    }
  },
  {
    "id": "remove-nth-from-end",
    "title": "Remove Nth Node From End",
    "difficulty": "Medium",
    "category": "Linked List",
    "description": "Hapus node ke-n dari belakang pada linked list ({value, next}; Python: dict) dalam satu kali lintasan, lalu kembalikan head. n selalu valid.",
    "input": "head dan bilangan n",
    "output": "Head hasil",
    "constraints": [
      "1 <= n <= panjang list"
    ],
    "hint": "Dua pointer: majukan pointer cepat sebanyak n langkah, lalu jalankan keduanya bersamaan.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "removeNthFromEnd",
    "params": [
      "head",
      "n"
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
                "next": {
                  "value": 4,
                  "next": {
                    "value": 5,
                    "next": null
                  }
                }
              }
            }
          },
          2
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 2,
            "next": {
              "value": 3,
              "next": {
                "value": 5,
                "next": null
              }
            }
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": null
          },
          1
        ],
        "expected": null
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": null
            }
          },
          1
        ],
        "expected": {
          "value": 1,
          "next": null
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": null
            }
          },
          2
        ],
        "expected": {
          "value": 2,
          "next": null
        }
      },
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
          },
          3
        ],
        "expected": {
          "value": 2,
          "next": {
            "value": 3,
            "next": null
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 3,
                "next": {
                  "value": 4,
                  "next": null
                }
              }
            }
          },
          4
        ],
        "expected": {
          "value": 2,
          "next": {
            "value": 3,
            "next": {
              "value": 4,
              "next": null
            }
          }
        }
      }
    ],
    "solution": {
      "javascript": "function removeNthFromEnd(head, n) {\n  const dummy = { value: 0, next: head };\n  let fast = dummy, slow = dummy;\n  for (let i = 0; i < n; i++) fast = fast.next;\n  while (fast.next) { fast = fast.next; slow = slow.next; }\n  slow.next = slow.next.next;\n  return dummy.next;\n}",
      "python": "def removeNthFromEnd(head, n):\n    dummy = {'value': 0, 'next': head}\n    fast = slow = dummy\n    for _ in range(n):\n        fast = fast['next']\n    while fast['next']:\n        fast = fast['next']\n        slow = slow['next']\n    slow['next'] = slow['next']['next']\n    return dummy['next']"
    }
  },
  {
    "id": "add-two-numbers",
    "title": "Add Two Numbers (Linked List)",
    "difficulty": "Medium",
    "category": "Linked List",
    "description": "Dua bilangan non-negatif disimpan sebagai linked list dengan digit terbalik (satuan di depan), misalnya 342 menjadi 2 -> 4 -> 3. Jumlahkan keduanya dan kembalikan hasil dalam bentuk yang sama. Node berbentuk {value, next}.",
    "input": "Dua head l1 dan l2",
    "output": "Head hasil penjumlahan",
    "constraints": [
      "1 <= panjang tiap list <= 100",
      "Tiap digit 0..9"
    ],
    "hint": "Jumlahkan digit demi digit sambil membawa carry; jangan lupa carry terakhir.",
    "time": "O(max(n, m))",
    "space": "O(max(n, m))",
    "fn": "addTwoNumbers",
    "params": [
      "l1",
      "l2"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 2,
            "next": {
              "value": 4,
              "next": {
                "value": 3,
                "next": null
              }
            }
          },
          {
            "value": 5,
            "next": {
              "value": 6,
              "next": {
                "value": 4,
                "next": null
              }
            }
          }
        ],
        "expected": {
          "value": 7,
          "next": {
            "value": 0,
            "next": {
              "value": 8,
              "next": null
            }
          }
        }
      },
      {
        "args": [
          {
            "value": 0,
            "next": null
          },
          {
            "value": 0,
            "next": null
          }
        ],
        "expected": {
          "value": 0,
          "next": null
        }
      },
      {
        "args": [
          {
            "value": 9,
            "next": {
              "value": 9,
              "next": {
                "value": 9,
                "next": {
                  "value": 9,
                  "next": {
                    "value": 9,
                    "next": {
                      "value": 9,
                      "next": {
                        "value": 9,
                        "next": null
                      }
                    }
                  }
                }
              }
            }
          },
          {
            "value": 9,
            "next": {
              "value": 9,
              "next": {
                "value": 9,
                "next": {
                  "value": 9,
                  "next": null
                }
              }
            }
          }
        ],
        "expected": {
          "value": 8,
          "next": {
            "value": 9,
            "next": {
              "value": 9,
              "next": {
                "value": 9,
                "next": {
                  "value": 0,
                  "next": {
                    "value": 0,
                    "next": {
                      "value": 0,
                      "next": {
                        "value": 1,
                        "next": null
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": null
          },
          {
            "value": 9,
            "next": {
              "value": 9,
              "next": null
            }
          }
        ],
        "expected": {
          "value": 0,
          "next": {
            "value": 0,
            "next": {
              "value": 1,
              "next": null
            }
          }
        }
      },
      {
        "args": [
          {
            "value": 5,
            "next": null
          },
          {
            "value": 5,
            "next": null
          }
        ],
        "expected": {
          "value": 0,
          "next": {
            "value": 1,
            "next": null
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 8,
              "next": null
            }
          },
          {
            "value": 0,
            "next": null
          }
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 8,
            "next": null
          }
        }
      }
    ],
    "solution": {
      "javascript": "function addTwoNumbers(l1, l2) {\n  const dummy = { value: 0, next: null };\n  let tail = dummy, carry = 0;\n  while (l1 || l2 || carry) {\n    const sum = (l1 ? l1.value : 0) + (l2 ? l2.value : 0) + carry;\n    carry = Math.floor(sum / 10);\n    tail.next = { value: sum % 10, next: null };\n    tail = tail.next;\n    l1 = l1 ? l1.next : null;\n    l2 = l2 ? l2.next : null;\n  }\n  return dummy.next;\n}",
      "python": "def addTwoNumbers(l1, l2):\n    dummy = {'value': 0, 'next': None}\n    tail, carry = dummy, 0\n    while l1 or l2 or carry:\n        total = (l1['value'] if l1 else 0) + (l2['value'] if l2 else 0) + carry\n        carry = total // 10\n        tail['next'] = {'value': total % 10, 'next': None}\n        tail = tail['next']\n        l1 = l1['next'] if l1 else None\n        l2 = l2['next'] if l2 else None\n    return dummy['next']"
    }
  },
  {
    "id": "level-order-traversal",
    "title": "Binary Tree Level Order Traversal",
    "difficulty": "Medium",
    "category": "Tree",
    "description": "Kembalikan nilai node per tingkat (level), dari kiri ke kanan, dari atas ke bawah. Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root",
    "output": "Array of array nilai per level",
    "constraints": [
      "0 <= jumlah node <= 2000"
    ],
    "hint": "BFS dengan queue; proses satu level penuh dalam satu putaran.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "levelOrder",
    "params": [
      "root"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 3,
            "left": {
              "value": 9,
              "left": null,
              "right": null
            },
            "right": {
              "value": 20,
              "left": {
                "value": 15,
                "left": null,
                "right": null
              },
              "right": {
                "value": 7,
                "left": null,
                "right": null
              }
            }
          }
        ],
        "expected": [
          [
            3
          ],
          [
            9,
            20
          ],
          [
            15,
            7
          ]
        ]
      },
      {
        "args": [
          {
            "value": 1,
            "left": null,
            "right": null
          }
        ],
        "expected": [
          [
            1
          ]
        ]
      },
      {
        "args": [
          null
        ],
        "expected": []
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": {
                "value": 4,
                "left": null,
                "right": null
              },
              "right": {
                "value": 5,
                "left": null,
                "right": null
              }
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": [
          [
            1
          ],
          [
            2,
            3
          ],
          [
            4,
            5
          ]
        ]
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": {
                "value": 3,
                "left": {
                  "value": 4,
                  "left": null,
                  "right": null
                },
                "right": null
              },
              "right": null
            },
            "right": null
          }
        ],
        "expected": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            4
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function levelOrder(root) {\n  const res = [];\n  if (!root) return res;\n  let queue = [root];\n  while (queue.length) {\n    res.push(queue.map(n => n.value));\n    const next = [];\n    for (const n of queue) {\n      if (n.left) next.push(n.left);\n      if (n.right) next.push(n.right);\n    }\n    queue = next;\n  }\n  return res;\n}",
      "python": "def levelOrder(root):\n    res = []\n    if not root:\n        return res\n    queue = [root]\n    while queue:\n        res.append([n['value'] for n in queue])\n        nxt = []\n        for n in queue:\n            if n['left']:\n                nxt.append(n['left'])\n            if n['right']:\n                nxt.append(n['right'])\n        queue = nxt\n    return res"
    }
  },
  {
    "id": "validate-bst",
    "title": "Validate Binary Search Tree",
    "difficulty": "Medium",
    "category": "Tree",
    "description": "Periksa apakah binary tree adalah BST yang valid: semua nilai di subtree kiri < node < semua nilai di subtree kanan (nilai sama tidak diperbolehkan). Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root",
    "output": "Boolean",
    "constraints": [
      "0 <= jumlah node <= 10^4"
    ],
    "hint": "Bukan hanya membandingkan dengan anak langsung: bawa batas bawah dan batas atas saat rekursi.",
    "time": "O(n)",
    "space": "O(h)",
    "fn": "isValidBST",
    "params": [
      "root"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 2,
            "left": {
              "value": 1,
              "left": null,
              "right": null
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": true
      },
      {
        "args": [
          {
            "value": 5,
            "left": {
              "value": 1,
              "left": null,
              "right": null
            },
            "right": {
              "value": 4,
              "left": {
                "value": 3,
                "left": null,
                "right": null
              },
              "right": {
                "value": 6,
                "left": null,
                "right": null
              }
            }
          }
        ],
        "expected": false
      },
      {
        "args": [
          {
            "value": 1,
            "left": null,
            "right": null
          }
        ],
        "expected": true
      },
      {
        "args": [
          null
        ],
        "expected": true
      },
      {
        "args": [
          {
            "value": 5,
            "left": {
              "value": 4,
              "left": null,
              "right": null
            },
            "right": {
              "value": 6,
              "left": {
                "value": 3,
                "left": null,
                "right": null
              },
              "right": {
                "value": 7,
                "left": null,
                "right": null
              }
            }
          }
        ],
        "expected": false
      },
      {
        "args": [
          {
            "value": 2,
            "left": {
              "value": 2,
              "left": null,
              "right": null
            },
            "right": {
              "value": 2,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": false
      },
      {
        "args": [
          {
            "value": 10,
            "left": {
              "value": 5,
              "left": null,
              "right": null
            },
            "right": {
              "value": 15,
              "left": {
                "value": 6,
                "left": null,
                "right": null
              },
              "right": {
                "value": 20,
                "left": null,
                "right": null
              }
            }
          }
        ],
        "expected": false
      }
    ],
    "solution": {
      "javascript": "function isValidBST(root) {\n  const check = (node, lo, hi) => {\n    if (!node) return true;\n    if (node.value <= lo || node.value >= hi) return false;\n    return check(node.left, lo, node.value) && check(node.right, node.value, hi);\n  };\n  return check(root, -Infinity, Infinity);\n}",
      "python": "def isValidBST(root):\n    def check(node, lo, hi):\n        if not node:\n            return True\n        if node['value'] <= lo or node['value'] >= hi:\n            return False\n        return check(node['left'], lo, node['value']) and check(node['right'], node['value'], hi)\n\n    return check(root, float('-inf'), float('inf'))"
    }
  },
  {
    "id": "lowest-common-ancestor",
    "title": "Lowest Common Ancestor",
    "difficulty": "Medium",
    "category": "Tree",
    "description": "Cari lowest common ancestor (LCA) dari dua node bernilai p dan q pada binary tree biasa (bukan BST). Kembalikan nilai node LCA. Nilai node unik dan p, q pasti ada. Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root, p, q",
    "output": "Nilai node LCA",
    "constraints": [
      "2 <= jumlah node <= 10^4"
    ],
    "hint": "Rekursi: jika kiri dan kanan sama-sama menemukan salah satu node, node saat ini adalah LCA.",
    "time": "O(n)",
    "space": "O(h)",
    "fn": "lowestCommonAncestor",
    "params": [
      "root",
      "p",
      "q"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 3,
            "left": {
              "value": 5,
              "left": {
                "value": 6,
                "left": null,
                "right": null
              },
              "right": {
                "value": 2,
                "left": {
                  "value": 7,
                  "left": null,
                  "right": null
                },
                "right": {
                  "value": 4,
                  "left": null,
                  "right": null
                }
              }
            },
            "right": {
              "value": 1,
              "left": {
                "value": 0,
                "left": null,
                "right": null
              },
              "right": {
                "value": 8,
                "left": null,
                "right": null
              }
            }
          },
          5,
          1
        ],
        "expected": 3
      },
      {
        "args": [
          {
            "value": 3,
            "left": {
              "value": 5,
              "left": {
                "value": 6,
                "left": null,
                "right": null
              },
              "right": {
                "value": 2,
                "left": {
                  "value": 7,
                  "left": null,
                  "right": null
                },
                "right": {
                  "value": 4,
                  "left": null,
                  "right": null
                }
              }
            },
            "right": {
              "value": 1,
              "left": {
                "value": 0,
                "left": null,
                "right": null
              },
              "right": {
                "value": 8,
                "left": null,
                "right": null
              }
            }
          },
          5,
          4
        ],
        "expected": 5
      },
      {
        "args": [
          {
            "value": 3,
            "left": {
              "value": 5,
              "left": {
                "value": 6,
                "left": null,
                "right": null
              },
              "right": {
                "value": 2,
                "left": {
                  "value": 7,
                  "left": null,
                  "right": null
                },
                "right": {
                  "value": 4,
                  "left": null,
                  "right": null
                }
              }
            },
            "right": {
              "value": 1,
              "left": {
                "value": 0,
                "left": null,
                "right": null
              },
              "right": {
                "value": 8,
                "left": null,
                "right": null
              }
            }
          },
          6,
          4
        ],
        "expected": 5
      },
      {
        "args": [
          {
            "value": 3,
            "left": {
              "value": 5,
              "left": {
                "value": 6,
                "left": null,
                "right": null
              },
              "right": {
                "value": 2,
                "left": {
                  "value": 7,
                  "left": null,
                  "right": null
                },
                "right": {
                  "value": 4,
                  "left": null,
                  "right": null
                }
              }
            },
            "right": {
              "value": 1,
              "left": {
                "value": 0,
                "left": null,
                "right": null
              },
              "right": {
                "value": 8,
                "left": null,
                "right": null
              }
            }
          },
          7,
          4
        ],
        "expected": 2
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": null
            },
            "right": null
          },
          1,
          2
        ],
        "expected": 1
      },
      {
        "args": [
          {
            "value": 3,
            "left": {
              "value": 5,
              "left": {
                "value": 6,
                "left": null,
                "right": null
              },
              "right": {
                "value": 2,
                "left": {
                  "value": 7,
                  "left": null,
                  "right": null
                },
                "right": {
                  "value": 4,
                  "left": null,
                  "right": null
                }
              }
            },
            "right": {
              "value": 1,
              "left": {
                "value": 0,
                "left": null,
                "right": null
              },
              "right": {
                "value": 8,
                "left": null,
                "right": null
              }
            }
          },
          0,
          8
        ],
        "expected": 1
      }
    ],
    "solution": {
      "javascript": "function lowestCommonAncestor(root, p, q) {\n  const find = (node) => {\n    if (!node) return null;\n    if (node.value === p || node.value === q) return node.value;\n    const left = find(node.left), right = find(node.right);\n    if (left !== null && right !== null) return node.value;\n    return left !== null ? left : right;\n  };\n  return find(root);\n}",
      "python": "def lowestCommonAncestor(root, p, q):\n    found = {'lca': None}\n\n    def walk(node):\n        if not node:\n            return False\n        left, right = walk(node['left']), walk(node['right'])\n        mid = node['value'] in (p, q)\n        if found['lca'] is None and (left + right + mid) >= 2:\n            found['lca'] = node['value']\n        return left or right or mid\n\n    walk(root)\n    return found['lca']"
    }
  },
  {
    "id": "invert-binary-tree",
    "title": "Invert Binary Tree",
    "difficulty": "Easy",
    "category": "Tree",
    "description": "Balik (mirror) binary tree: tukar anak kiri dan kanan di setiap node. Kembalikan root. Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root",
    "output": "root hasil",
    "constraints": [
      "0 <= jumlah node <= 100"
    ],
    "hint": "Rekursi: balik subtree kiri dan kanan, lalu tukar posisinya.",
    "time": "O(n)",
    "space": "O(h)",
    "fn": "invertTree",
    "params": [
      "root"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 4,
            "left": {
              "value": 2,
              "left": {
                "value": 1,
                "left": null,
                "right": null
              },
              "right": {
                "value": 3,
                "left": null,
                "right": null
              }
            },
            "right": {
              "value": 7,
              "left": {
                "value": 6,
                "left": null,
                "right": null
              },
              "right": {
                "value": 9,
                "left": null,
                "right": null
              }
            }
          }
        ],
        "expected": {
          "value": 4,
          "left": {
            "value": 7,
            "left": {
              "value": 9,
              "left": null,
              "right": null
            },
            "right": {
              "value": 6,
              "left": null,
              "right": null
            }
          },
          "right": {
            "value": 2,
            "left": {
              "value": 3,
              "left": null,
              "right": null
            },
            "right": {
              "value": 1,
              "left": null,
              "right": null
            }
          }
        }
      },
      {
        "args": [
          {
            "value": 2,
            "left": {
              "value": 1,
              "left": null,
              "right": null
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": {
          "value": 2,
          "left": {
            "value": 3,
            "left": null,
            "right": null
          },
          "right": {
            "value": 1,
            "left": null,
            "right": null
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
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": null
            },
            "right": null
          }
        ],
        "expected": {
          "value": 1,
          "left": null,
          "right": {
            "value": 2,
            "left": null,
            "right": null
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "left": null,
            "right": {
              "value": 2,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": {
          "value": 1,
          "left": {
            "value": 2,
            "left": null,
            "right": null
          },
          "right": null
        }
      }
    ],
    "solution": {
      "javascript": "function invertTree(root) {\n  if (!root) return null;\n  const left = invertTree(root.left), right = invertTree(root.right);\n  root.left = right;\n  root.right = left;\n  return root;\n}",
      "python": "def invertTree(root):\n    if not root:\n        return None\n    left, right = invertTree(root['left']), invertTree(root['right'])\n    root['left'], root['right'] = right, left\n    return root"
    }
  },
  {
    "id": "diameter-of-tree",
    "title": "Diameter of Binary Tree",
    "difficulty": "Easy",
    "category": "Tree",
    "description": "Diameter adalah jumlah edge pada jalur terpanjang antara dua node mana pun (jalur tidak harus lewat root). Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root",
    "output": "Diameter (jumlah edge)",
    "constraints": [
      "0 <= jumlah node <= 10^4"
    ],
    "hint": "Untuk tiap node, diameter lewat node itu = tinggi kiri + tinggi kanan. Simpan nilai terbesar.",
    "time": "O(n)",
    "space": "O(h)",
    "fn": "diameterOfTree",
    "params": [
      "root"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": {
                "value": 4,
                "left": null,
                "right": null
              },
              "right": {
                "value": 5,
                "left": null,
                "right": null
              }
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": 3
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": null
            },
            "right": null
          }
        ],
        "expected": 1
      },
      {
        "args": [
          {
            "value": 1,
            "left": null,
            "right": null
          }
        ],
        "expected": 0
      },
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
            "left": {
              "value": 2,
              "left": {
                "value": 3,
                "left": {
                  "value": 4,
                  "left": null,
                  "right": null
                },
                "right": null
              },
              "right": null
            },
            "right": null
          }
        ],
        "expected": 3
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": {
                "value": 4,
                "left": {
                  "value": 6,
                  "left": null,
                  "right": null
                },
                "right": null
              },
              "right": {
                "value": 5,
                "left": null,
                "right": {
                  "value": 7,
                  "left": null,
                  "right": null
                }
              }
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": 4
      }
    ],
    "solution": {
      "javascript": "function diameterOfTree(root) {\n  let best = 0;\n  const height = (node) => {\n    if (!node) return 0;\n    const l = height(node.left), r = height(node.right);\n    best = Math.max(best, l + r);\n    return 1 + Math.max(l, r);\n  };\n  height(root);\n  return best;\n}",
      "python": "def diameterOfTree(root):\n    best = 0\n\n    def height(node):\n        nonlocal best\n        if not node:\n            return 0\n        l, r = height(node['left']), height(node['right'])\n        best = max(best, l + r)\n        return 1 + max(l, r)\n\n    height(root)\n    return best"
    }
  },
  {
    "id": "path-sum",
    "title": "Path Sum",
    "difficulty": "Easy",
    "category": "Tree",
    "description": "Kembalikan true jika ada jalur dari root ke sebuah leaf (node tanpa anak) yang jumlah nilainya tepat sama dengan target. Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root dan target",
    "output": "Boolean",
    "constraints": [
      "0 <= jumlah node <= 5000",
      "Nilai bisa negatif"
    ],
    "hint": "Kurangi target saat turun; di leaf, cek apakah sisanya sama dengan nilai node.",
    "time": "O(n)",
    "space": "O(h)",
    "fn": "hasPathSum",
    "params": [
      "root",
      "target"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 5,
            "left": {
              "value": 4,
              "left": {
                "value": 11,
                "left": {
                  "value": 7,
                  "left": null,
                  "right": null
                },
                "right": {
                  "value": 2,
                  "left": null,
                  "right": null
                }
              },
              "right": null
            },
            "right": {
              "value": 8,
              "left": {
                "value": 13,
                "left": null,
                "right": null
              },
              "right": {
                "value": 4,
                "left": null,
                "right": {
                  "value": 1,
                  "left": null,
                  "right": null
                }
              }
            }
          },
          22
        ],
        "expected": true
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": null
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          },
          5
        ],
        "expected": false
      },
      {
        "args": [
          null,
          0
        ],
        "expected": false
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": null
            },
            "right": null
          },
          1
        ],
        "expected": false
      },
      {
        "args": [
          {
            "value": 1,
            "left": null,
            "right": null
          },
          1
        ],
        "expected": true
      },
      {
        "args": [
          {
            "value": -2,
            "left": null,
            "right": {
              "value": -3,
              "left": null,
              "right": null
            }
          },
          -5
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function hasPathSum(root, target) {\n  if (!root) return false;\n  if (!root.left && !root.right) return root.value === target;\n  return hasPathSum(root.left, target - root.value) || hasPathSum(root.right, target - root.value);\n}",
      "python": "def hasPathSum(root, target):\n    if not root:\n        return False\n    if not root['left'] and not root['right']:\n        return root['value'] == target\n    return hasPathSum(root['left'], target - root['value']) or hasPathSum(root['right'], target - root['value'])"
    }
  },
  {
    "id": "max-path-sum",
    "title": "Binary Tree Maximum Path Sum",
    "difficulty": "Hard",
    "category": "Tree",
    "description": "Jalur adalah urutan node yang saling terhubung (tidak harus lewat root dan tidak harus berakhir di leaf), dan tiap node hanya dipakai sekali. Kembalikan jumlah nilai terbesar dari sebuah jalur (minimal satu node). Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root",
    "output": "Jumlah jalur terbesar",
    "constraints": [
      "1 <= jumlah node <= 3 * 10^4",
      "Nilai bisa negatif"
    ],
    "hint": "Rekursi mengembalikan keuntungan terbaik satu cabang (abaikan cabang negatif); perbarui jawaban dengan node + kiri + kanan.",
    "time": "O(n)",
    "space": "O(h)",
    "fn": "maxPathSum",
    "params": [
      "root"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": null
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": 6
      },
      {
        "args": [
          {
            "value": -10,
            "left": {
              "value": 9,
              "left": null,
              "right": null
            },
            "right": {
              "value": 20,
              "left": {
                "value": 15,
                "left": null,
                "right": null
              },
              "right": {
                "value": 7,
                "left": null,
                "right": null
              }
            }
          }
        ],
        "expected": 42
      },
      {
        "args": [
          {
            "value": -3,
            "left": null,
            "right": null
          }
        ],
        "expected": -3
      },
      {
        "args": [
          {
            "value": 2,
            "left": {
              "value": -1,
              "left": null,
              "right": null
            },
            "right": null
          }
        ],
        "expected": 2
      },
      {
        "args": [
          {
            "value": 5,
            "left": {
              "value": 4,
              "left": {
                "value": 11,
                "left": {
                  "value": 7,
                  "left": null,
                  "right": null
                },
                "right": {
                  "value": 2,
                  "left": null,
                  "right": null
                }
              },
              "right": null
            },
            "right": {
              "value": 8,
              "left": {
                "value": 13,
                "left": null,
                "right": null
              },
              "right": {
                "value": 4,
                "left": null,
                "right": {
                  "value": 1,
                  "left": null,
                  "right": null
                }
              }
            }
          }
        ],
        "expected": 48
      },
      {
        "args": [
          {
            "value": -2,
            "left": {
              "value": -1,
              "left": null,
              "right": null
            },
            "right": null
          }
        ],
        "expected": -1
      }
    ],
    "solution": {
      "javascript": "function maxPathSum(root) {\n  let best = -Infinity;\n  const gain = (node) => {\n    if (!node) return 0;\n    const l = Math.max(0, gain(node.left)), r = Math.max(0, gain(node.right));\n    best = Math.max(best, node.value + l + r);\n    return node.value + Math.max(l, r);\n  };\n  gain(root);\n  return best;\n}",
      "python": "def maxPathSum(root):\n    best = float('-inf')\n\n    def gain(node):\n        nonlocal best\n        if not node:\n            return 0\n        l, r = max(0, gain(node['left'])), max(0, gain(node['right']))\n        best = max(best, node['value'] + l + r)\n        return node['value'] + max(l, r)\n\n    gain(root)\n    return best"
    }
  },
  {
    "id": "kth-smallest-bst",
    "title": "Kth Smallest Element in a BST",
    "difficulty": "Medium",
    "category": "Tree",
    "description": "Kembalikan nilai terkecil ke-k (mulai dari 1) pada sebuah BST. Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root dan k",
    "output": "Nilai terkecil ke-k",
    "constraints": [
      "1 <= k <= jumlah node"
    ],
    "hint": "Traversal inorder pada BST menghasilkan nilai terurut. Berhenti saat urutan ke-k tercapai.",
    "time": "O(h + k)",
    "space": "O(h)",
    "fn": "kthSmallest",
    "params": [
      "root",
      "k"
    ],
    "tests": [
      {
        "args": [
          {
            "value": 3,
            "left": {
              "value": 1,
              "left": null,
              "right": {
                "value": 2,
                "left": null,
                "right": null
              }
            },
            "right": {
              "value": 4,
              "left": null,
              "right": null
            }
          },
          1
        ],
        "expected": 1
      },
      {
        "args": [
          {
            "value": 5,
            "left": {
              "value": 3,
              "left": {
                "value": 2,
                "left": {
                  "value": 1,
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
            },
            "right": {
              "value": 6,
              "left": null,
              "right": null
            }
          },
          3
        ],
        "expected": 3
      },
      {
        "args": [
          {
            "value": 1,
            "left": null,
            "right": null
          },
          1
        ],
        "expected": 1
      },
      {
        "args": [
          {
            "value": 2,
            "left": {
              "value": 1,
              "left": null,
              "right": null
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          },
          3
        ],
        "expected": 3
      },
      {
        "args": [
          {
            "value": 5,
            "left": {
              "value": 3,
              "left": {
                "value": 2,
                "left": {
                  "value": 1,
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
            },
            "right": {
              "value": 6,
              "left": null,
              "right": null
            }
          },
          6
        ],
        "expected": 6
      }
    ],
    "solution": {
      "javascript": "function kthSmallest(root, k) {\n  const stack = [];\n  let node = root;\n  while (node || stack.length) {\n    while (node) { stack.push(node); node = node.left; }\n    node = stack.pop();\n    if (--k === 0) return node.value;\n    node = node.right;\n  }\n  return null;\n}",
      "python": "def kthSmallest(root, k):\n    stack, node = [], root\n    while node or stack:\n        while node:\n            stack.append(node)\n            node = node['left']\n        node = stack.pop()\n        k -= 1\n        if k == 0:\n            return node['value']\n        node = node['right']\n    return None"
    }
  },
  {
    "id": "symmetric-tree",
    "title": "Symmetric Tree",
    "difficulty": "Easy",
    "category": "Tree",
    "description": "Periksa apakah binary tree simetris terhadap pusatnya (cermin dirinya sendiri). Binary tree berbentuk {value, left, right} (Python: dict); pohon kosong adalah null/None.",
    "input": "root",
    "output": "Boolean",
    "constraints": [
      "0 <= jumlah node <= 1000"
    ],
    "hint": "Bandingkan dua subtree secara rekursif: kiri dari yang satu dengan kanan dari yang lain.",
    "time": "O(n)",
    "space": "O(h)",
    "fn": "isSymmetric",
    "params": [
      "root"
    ],
    "tests": [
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
              "right": {
                "value": 4,
                "left": null,
                "right": null
              }
            },
            "right": {
              "value": 2,
              "left": {
                "value": 4,
                "left": null,
                "right": null
              },
              "right": {
                "value": 3,
                "left": null,
                "right": null
              }
            }
          }
        ],
        "expected": true
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": {
                "value": 3,
                "left": null,
                "right": null
              }
            },
            "right": {
              "value": 2,
              "left": null,
              "right": {
                "value": 3,
                "left": null,
                "right": null
              }
            }
          }
        ],
        "expected": false
      },
      {
        "args": [
          null
        ],
        "expected": true
      },
      {
        "args": [
          {
            "value": 1,
            "left": null,
            "right": null
          }
        ],
        "expected": true
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": null
            },
            "right": {
              "value": 3,
              "left": null,
              "right": null
            }
          }
        ],
        "expected": false
      },
      {
        "args": [
          {
            "value": 1,
            "left": {
              "value": 2,
              "left": null,
              "right": {
                "value": 3,
                "left": null,
                "right": null
              }
            },
            "right": {
              "value": 2,
              "left": {
                "value": 3,
                "left": null,
                "right": null
              },
              "right": null
            }
          }
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function isSymmetric(root) {\n  const mirror = (a, b) => {\n    if (!a && !b) return true;\n    if (!a || !b || a.value !== b.value) return false;\n    return mirror(a.left, b.right) && mirror(a.right, b.left);\n  };\n  return !root || mirror(root.left, root.right);\n}",
      "python": "def isSymmetric(root):\n    def mirror(a, b):\n        if not a and not b:\n            return True\n        if not a or not b or a['value'] != b['value']:\n            return False\n        return mirror(a['left'], b['right']) and mirror(a['right'], b['left'])\n\n    return not root or mirror(root['left'], root['right'])"
    }
  },
  {
    "id": "course-schedule",
    "title": "Course Schedule",
    "difficulty": "Medium",
    "category": "Graph",
    "description": "Ada n mata kuliah bernomor 0..n-1. prerequisites berisi pasangan [a, b] artinya b harus diambil sebelum a. Kembalikan true jika semua mata kuliah bisa diselesaikan (tidak ada siklus ketergantungan).",
    "input": "Bilangan n dan array prerequisites",
    "output": "Boolean",
    "constraints": [
      "1 <= n <= 2000",
      "0 <= jumlah pasangan <= 5000"
    ],
    "hint": "Topological sort (Kahn): proses node berderajat masuk 0. Jika semua terproses, tidak ada siklus.",
    "time": "O(V + E)",
    "space": "O(V + E)",
    "fn": "canFinish",
    "params": [
      "n",
      "prerequisites"
    ],
    "tests": [
      {
        "args": [
          2,
          [
            [
              1,
              0
            ]
          ]
        ],
        "expected": true
      },
      {
        "args": [
          2,
          [
            [
              1,
              0
            ],
            [
              0,
              1
            ]
          ]
        ],
        "expected": false
      },
      {
        "args": [
          4,
          [
            [
              1,
              0
            ],
            [
              2,
              1
            ],
            [
              3,
              2
            ]
          ]
        ],
        "expected": true
      },
      {
        "args": [
          3,
          [
            [
              0,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              0
            ]
          ]
        ],
        "expected": false
      },
      {
        "args": [
          1,
          []
        ],
        "expected": true
      },
      {
        "args": [
          5,
          [
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              4,
              3
            ]
          ]
        ],
        "expected": true
      },
      {
        "args": [
          3,
          [
            [
              1,
              0
            ],
            [
              1,
              2
            ],
            [
              0,
              1
            ]
          ]
        ],
        "expected": false
      }
    ],
    "solution": {
      "javascript": "function canFinish(n, prerequisites) {\n  const graph = Array.from({ length: n }, () => []);\n  const indegree = new Array(n).fill(0);\n  for (const [a, b] of prerequisites) { graph[b].push(a); indegree[a]++; }\n  const queue = [];\n  for (let i = 0; i < n; i++) if (indegree[i] === 0) queue.push(i);\n  let done = 0;\n  while (queue.length) {\n    const cur = queue.shift();\n    done++;\n    for (const next of graph[cur]) if (--indegree[next] === 0) queue.push(next);\n  }\n  return done === n;\n}",
      "python": "from collections import deque\n\ndef canFinish(n, prerequisites):\n    graph = [[] for _ in range(n)]\n    indegree = [0] * n\n    for a, b in prerequisites:\n        graph[b].append(a)\n        indegree[a] += 1\n    queue = deque(i for i in range(n) if indegree[i] == 0)\n    done = 0\n    while queue:\n        cur = queue.popleft()\n        done += 1\n        for nxt in graph[cur]:\n            indegree[nxt] -= 1\n            if indegree[nxt] == 0:\n                queue.append(nxt)\n    return done == n"
    }
  },
  {
    "id": "number-of-provinces",
    "title": "Number of Provinces",
    "difficulty": "Medium",
    "category": "Graph",
    "description": "isConnected[i][j] = 1 berarti kota i dan j terhubung langsung. Provinsi adalah kelompok kota yang saling terhubung (langsung atau tidak langsung). Hitung jumlah provinsi.",
    "input": "Matriks isConnected n x n",
    "output": "Jumlah provinsi",
    "constraints": [
      "1 <= n <= 200",
      "Matriks simetris, diagonal bernilai 1"
    ],
    "hint": "Hitung jumlah komponen terhubung dengan DFS/BFS atau Union-Find.",
    "time": "O(n^2)",
    "space": "O(n)",
    "fn": "findCircleNum",
    "params": [
      "isConnected"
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
              1,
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
              1,
              0,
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
        "expected": 3
      },
      {
        "args": [
          [
            [
              1
            ]
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              1,
              1,
              1
            ],
            [
              1,
              1,
              1
            ],
            [
              1,
              1,
              1
            ]
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              1,
              0,
              0,
              1
            ],
            [
              0,
              1,
              1,
              0
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              1,
              0,
              1,
              1
            ]
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              1,
              0
            ],
            [
              0,
              1
            ]
          ]
        ],
        "expected": 2
      }
    ],
    "solution": {
      "javascript": "function findCircleNum(isConnected) {\n  const n = isConnected.length;\n  const seen = new Array(n).fill(false);\n  let provinces = 0;\n  for (let i = 0; i < n; i++) {\n    if (seen[i]) continue;\n    provinces++;\n    const stack = [i];\n    seen[i] = true;\n    while (stack.length) {\n      const cur = stack.pop();\n      for (let j = 0; j < n; j++) {\n        if (isConnected[cur][j] === 1 && !seen[j]) { seen[j] = true; stack.push(j); }\n      }\n    }\n  }\n  return provinces;\n}",
      "python": "def findCircleNum(isConnected):\n    n = len(isConnected)\n    seen = [False] * n\n    provinces = 0\n    for i in range(n):\n        if seen[i]:\n            continue\n        provinces += 1\n        stack = [i]\n        seen[i] = True\n        while stack:\n            cur = stack.pop()\n            for j in range(n):\n                if isConnected[cur][j] == 1 and not seen[j]:\n                    seen[j] = True\n                    stack.append(j)\n    return provinces"
    }
  },
  {
    "id": "rotting-oranges",
    "title": "Rotting Oranges",
    "difficulty": "Medium",
    "category": "Graph",
    "description": "Grid berisi 0 (kosong), 1 (jeruk segar), 2 (jeruk busuk). Tiap menit, jeruk segar yang bersebelahan (4 arah) dengan jeruk busuk ikut membusuk. Kembalikan jumlah menit sampai tidak ada jeruk segar, atau -1 bila mustahil.",
    "input": "Grid angka",
    "output": "Menit atau -1",
    "constraints": [
      "1 <= baris, kolom <= 10"
    ],
    "hint": "BFS multi-source: masukkan semua jeruk busuk awal ke queue, lalu proses per level (per menit).",
    "time": "O(m * n)",
    "space": "O(m * n)",
    "fn": "orangesRotting",
    "params": [
      "grid"
    ],
    "tests": [
      {
        "args": [
          [
            [
              2,
              1,
              1
            ],
            [
              1,
              1,
              0
            ],
            [
              0,
              1,
              1
            ]
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            [
              2,
              1,
              1
            ],
            [
              0,
              1,
              1
            ],
            [
              1,
              0,
              1
            ]
          ]
        ],
        "expected": -1
      },
      {
        "args": [
          [
            [
              0,
              2
            ]
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            [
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
              1
            ]
          ]
        ],
        "expected": -1
      },
      {
        "args": [
          [
            [
              2,
              2
            ],
            [
              1,
              1
            ],
            [
              0,
              0
            ],
            [
              2,
              0
            ]
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              2,
              1,
              1,
              1,
              1
            ]
          ]
        ],
        "expected": 4
      }
    ],
    "solution": {
      "javascript": "function orangesRotting(grid) {\n  const g = grid.map(r => [...r]);\n  let queue = [], fresh = 0;\n  for (let r = 0; r < g.length; r++) for (let c = 0; c < g[0].length; c++) {\n    if (g[r][c] === 2) queue.push([r, c]);\n    else if (g[r][c] === 1) fresh++;\n  }\n  let minutes = 0;\n  while (queue.length && fresh > 0) {\n    const next = [];\n    for (const [r, c] of queue) {\n      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {\n        const nr = r + dr, nc = c + dc;\n        if (nr >= 0 && nc >= 0 && nr < g.length && nc < g[0].length && g[nr][nc] === 1) {\n          g[nr][nc] = 2; fresh--; next.push([nr, nc]);\n        }\n      }\n    }\n    queue = next;\n    minutes++;\n  }\n  return fresh === 0 ? minutes : -1;\n}",
      "python": "def orangesRotting(grid):\n    g = [row[:] for row in grid]\n    queue, fresh = [], 0\n    for r in range(len(g)):\n        for c in range(len(g[0])):\n            if g[r][c] == 2:\n                queue.append((r, c))\n            elif g[r][c] == 1:\n                fresh += 1\n    minutes = 0\n    while queue and fresh > 0:\n        nxt = []\n        for r, c in queue:\n            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < len(g) and 0 <= nc < len(g[0]) and g[nr][nc] == 1:\n                    g[nr][nc] = 2\n                    fresh -= 1\n                    nxt.append((nr, nc))\n        queue = nxt\n        minutes += 1\n    return minutes if fresh == 0 else -1"
    }
  },
  {
    "id": "word-ladder",
    "title": "Word Ladder",
    "difficulty": "Hard",
    "category": "Graph",
    "description": "Ubah kata begin menjadi end dengan mengganti satu huruf per langkah, dan setiap kata antara harus ada di daftar words. Kembalikan jumlah kata pada urutan transformasi terpendek (termasuk begin dan end), atau 0 bila tidak mungkin.",
    "input": "String begin, end, dan array words",
    "output": "Panjang urutan terpendek atau 0",
    "constraints": [
      "1 <= panjang kata <= 10",
      "Semua kata sama panjang, huruf kecil"
    ],
    "hint": "BFS dari begin; untuk tiap kata coba ganti tiap posisi dengan a..z dan cek di set.",
    "time": "O(N * L * 26)",
    "space": "O(N * L)",
    "fn": "ladderLength",
    "params": [
      "begin",
      "end",
      "words"
    ],
    "tests": [
      {
        "args": [
          "hit",
          "cog",
          [
            "hot",
            "dot",
            "dog",
            "lot",
            "log",
            "cog"
          ]
        ],
        "expected": 5
      },
      {
        "args": [
          "hit",
          "cog",
          [
            "hot",
            "dot",
            "dog",
            "lot",
            "log"
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          "a",
          "c",
          [
            "a",
            "b",
            "c"
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          "hot",
          "dog",
          [
            "hot",
            "dog"
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          "hit",
          "hot",
          [
            "hot"
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          "red",
          "tax",
          [
            "ted",
            "tex",
            "red",
            "tax",
            "tad",
            "den",
            "rex",
            "pee"
          ]
        ],
        "expected": 4
      }
    ],
    "solution": {
      "javascript": "function ladderLength(begin, end, words) {\n  const dict = new Set(words);\n  if (!dict.has(end)) return 0;\n  let queue = [begin], steps = 1;\n  const seen = new Set([begin]);\n  while (queue.length) {\n    const next = [];\n    for (const word of queue) {\n      if (word === end) return steps;\n      for (let i = 0; i < word.length; i++) {\n        for (let code = 97; code <= 122; code++) {\n          const cand = word.slice(0, i) + String.fromCharCode(code) + word.slice(i + 1);\n          if (dict.has(cand) && !seen.has(cand)) { seen.add(cand); next.push(cand); }\n        }\n      }\n    }\n    queue = next;\n    steps++;\n  }\n  return 0;\n}",
      "python": "def ladderLength(begin, end, words):\n    dictionary = set(words)\n    if end not in dictionary:\n        return 0\n    queue, steps = [begin], 1\n    seen = {begin}\n    while queue:\n        nxt = []\n        for word in queue:\n            if word == end:\n                return steps\n            for i in range(len(word)):\n                for code in range(97, 123):\n                    cand = word[:i] + chr(code) + word[i + 1:]\n                    if cand in dictionary and cand not in seen:\n                        seen.add(cand)\n                        nxt.append(cand)\n        queue = nxt\n        steps += 1\n    return 0"
    }
  },
  {
    "id": "network-delay-time",
    "title": "Network Delay Time (Dijkstra)",
    "difficulty": "Medium",
    "category": "Graph",
    "description": "times[i] = [u, v, w] artinya sinyal dari node u ke v butuh w satuan waktu (berarah). Sinyal dikirim dari node k. Kembalikan waktu minimum agar semua n node (bernomor 1..n) menerima sinyal, atau -1 bila ada yang tidak terjangkau.",
    "input": "Array times, bilangan n, dan k",
    "output": "Waktu minimum atau -1",
    "constraints": [
      "1 <= n <= 100",
      "0 <= jumlah edge <= 6000",
      "Bobot >= 0"
    ],
    "hint": "Dijkstra: selalu perluas node dengan jarak terkecil yang belum diproses. Jawabannya adalah jarak terjauh.",
    "time": "O(V^2 + E)",
    "space": "O(V + E)",
    "fn": "networkDelayTime",
    "params": [
      "times",
      "n",
      "k"
    ],
    "tests": [
      {
        "args": [
          [
            [
              2,
              1,
              1
            ],
            [
              2,
              3,
              1
            ],
            [
              3,
              4,
              1
            ]
          ],
          4,
          2
        ],
        "expected": 2
      },
      {
        "args": [
          [
            [
              1,
              2,
              1
            ]
          ],
          2,
          1
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              1,
              2,
              1
            ]
          ],
          2,
          2
        ],
        "expected": -1
      },
      {
        "args": [
          [
            [
              1,
              2,
              1
            ],
            [
              2,
              3,
              2
            ],
            [
              1,
              3,
              4
            ]
          ],
          3,
          1
        ],
        "expected": 3
      },
      {
        "args": [
          [],
          1,
          1
        ],
        "expected": 0
      },
      {
        "args": [
          [
            [
              1,
              2,
              5
            ],
            [
              1,
              3,
              2
            ],
            [
              3,
              2,
              1
            ],
            [
              2,
              4,
              1
            ]
          ],
          4,
          1
        ],
        "expected": 4
      }
    ],
    "solution": {
      "javascript": "function networkDelayTime(times, n, k) {\n  const graph = Array.from({ length: n + 1 }, () => []);\n  for (const [u, v, w] of times) graph[u].push([v, w]);\n  const dist = new Array(n + 1).fill(Infinity);\n  const done = new Array(n + 1).fill(false);\n  dist[k] = 0;\n  for (let step = 0; step < n; step++) {\n    let u = -1;\n    for (let i = 1; i <= n; i++) if (!done[i] && (u === -1 || dist[i] < dist[u])) u = i;\n    if (u === -1 || dist[u] === Infinity) break;\n    done[u] = true;\n    for (const [v, w] of graph[u]) if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;\n  }\n  const worst = Math.max(...dist.slice(1));\n  return worst === Infinity ? -1 : worst;\n}",
      "python": "def networkDelayTime(times, n, k):\n    graph = [[] for _ in range(n + 1)]\n    for u, v, w in times:\n        graph[u].append((v, w))\n    inf = float('inf')\n    dist = [inf] * (n + 1)\n    done = [False] * (n + 1)\n    dist[k] = 0\n    for _ in range(n):\n        u = -1\n        for i in range(1, n + 1):\n            if not done[i] and (u == -1 or dist[i] < dist[u]):\n                u = i\n        if u == -1 or dist[u] == inf:\n            break\n        done[u] = True\n        for v, w in graph[u]:\n            if dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n    worst = max(dist[1:])\n    return -1 if worst == inf else worst"
    }
  },
  {
    "id": "shortest-path-grid",
    "title": "Shortest Path in a Grid",
    "difficulty": "Medium",
    "category": "Graph",
    "description": "Grid berisi 0 (jalan terbuka) dan 1 (tembok). Dari sel kiri-atas ke kanan-bawah, bergerak 4 arah. Kembalikan jumlah sel pada jalur terpendek (termasuk sel awal dan akhir), atau -1 bila tidak ada jalur.",
    "input": "Grid angka",
    "output": "Jumlah sel atau -1",
    "constraints": [
      "1 <= baris, kolom <= 100"
    ],
    "hint": "BFS dari sel awal; jarak pertama kali sampai di sel akhir pasti terpendek.",
    "time": "O(m * n)",
    "space": "O(m * n)",
    "fn": "shortestPathGrid",
    "params": [
      "grid"
    ],
    "tests": [
      {
        "args": [
          [
            [
              0,
              1
            ],
            [
              1,
              0
            ]
          ]
        ],
        "expected": -1
      },
      {
        "args": [
          [
            [
              0,
              0,
              0
            ],
            [
              1,
              1,
              0
            ],
            [
              0,
              0,
              0
            ]
          ]
        ],
        "expected": 5
      },
      {
        "args": [
          [
            [
              0
            ]
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              1,
              0
            ],
            [
              0,
              0
            ]
          ]
        ],
        "expected": -1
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
        "expected": 3
      },
      {
        "args": [
          [
            [
              0,
              0,
              0,
              0
            ],
            [
              1,
              1,
              0,
              1
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              1,
              1,
              0
            ]
          ]
        ],
        "expected": 7
      },
      {
        "args": [
          [
            [
              0,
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
              0
            ]
          ]
        ],
        "expected": 5
      }
    ],
    "solution": {
      "javascript": "function shortestPathGrid(grid) {\n  const rows = grid.length, cols = grid[0].length;\n  if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return -1;\n  const seen = Array.from({ length: rows }, () => new Array(cols).fill(false));\n  let queue = [[0, 0]], steps = 1;\n  seen[0][0] = true;\n  while (queue.length) {\n    const next = [];\n    for (const [r, c] of queue) {\n      if (r === rows - 1 && c === cols - 1) return steps;\n      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {\n        const nr = r + dr, nc = c + dc;\n        if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && !seen[nr][nc] && grid[nr][nc] === 0) {\n          seen[nr][nc] = true; next.push([nr, nc]);\n        }\n      }\n    }\n    queue = next;\n    steps++;\n  }\n  return -1;\n}",
      "python": "def shortestPathGrid(grid):\n    rows, cols = len(grid), len(grid[0])\n    if grid[0][0] == 1 or grid[rows - 1][cols - 1] == 1:\n        return -1\n    seen = [[False] * cols for _ in range(rows)]\n    queue, steps = [(0, 0)], 1\n    seen[0][0] = True\n    while queue:\n        nxt = []\n        for r, c in queue:\n            if r == rows - 1 and c == cols - 1:\n                return steps\n            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < rows and 0 <= nc < cols and not seen[nr][nc] and grid[nr][nc] == 0:\n                    seen[nr][nc] = True\n                    nxt.append((nr, nc))\n        queue = nxt\n        steps += 1\n    return -1"
    }
  },
  {
    "id": "is-bipartite",
    "title": "Is Graph Bipartite?",
    "difficulty": "Medium",
    "category": "Graph",
    "description": "Graph tak berarah diberikan sebagai adjacency list (graph[i] = tetangga node i). Graph bipartit bila node bisa dibagi menjadi dua kelompok sehingga setiap edge menghubungkan node dari kelompok berbeda. Kembalikan true/false.",
    "input": "Adjacency list graph",
    "output": "Boolean",
    "constraints": [
      "1 <= jumlah node <= 100"
    ],
    "hint": "Warnai node dengan dua warna secara BFS/DFS. Jika bertemu tetangga dengan warna sama, tidak bipartit. Jangan lupa graph bisa terputus.",
    "time": "O(V + E)",
    "space": "O(V)",
    "fn": "isBipartite",
    "params": [
      "graph"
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
              0,
              2
            ],
            [
              0,
              1,
              3
            ],
            [
              0,
              2
            ]
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            [
              1,
              3
            ],
            [
              0,
              2
            ],
            [
              1,
              3
            ],
            [
              0,
              2
            ]
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            []
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            [
              1
            ],
            [
              0
            ],
            [
              3
            ],
            [
              2
            ]
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            [
              1,
              2
            ],
            [
              0,
              2
            ],
            [
              0,
              1
            ]
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            [],
            [
              3
            ],
            [],
            [
              1
            ],
            []
          ]
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function isBipartite(graph) {\n  const color = new Array(graph.length).fill(0);\n  for (let start = 0; start < graph.length; start++) {\n    if (color[start] !== 0) continue;\n    color[start] = 1;\n    const queue = [start];\n    while (queue.length) {\n      const cur = queue.shift();\n      for (const next of graph[cur]) {\n        if (color[next] === 0) { color[next] = -color[cur]; queue.push(next); }\n        else if (color[next] === color[cur]) return false;\n      }\n    }\n  }\n  return true;\n}",
      "python": "from collections import deque\n\ndef isBipartite(graph):\n    color = [0] * len(graph)\n    for start in range(len(graph)):\n        if color[start] != 0:\n            continue\n        color[start] = 1\n        queue = deque([start])\n        while queue:\n            cur = queue.popleft()\n            for nxt in graph[cur]:\n                if color[nxt] == 0:\n                    color[nxt] = -color[cur]\n                    queue.append(nxt)\n                elif color[nxt] == color[cur]:\n                    return False\n    return True"
    }
  },
  {
    "id": "climbing-stairs",
    "title": "Climbing Stairs",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "description": "Untuk mencapai puncak tangga dengan n anak tangga, tiap langkah boleh naik 1 atau 2 anak tangga. Hitung berapa cara berbeda untuk sampai ke puncak.",
    "input": "Bilangan n",
    "output": "Jumlah cara",
    "constraints": [
      "1 <= n <= 45"
    ],
    "hint": "Cara ke anak tangga n = cara ke n - 1 + cara ke n - 2 (pola Fibonacci).",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "climbStairs",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          1
        ],
        "expected": 1
      },
      {
        "args": [
          2
        ],
        "expected": 2
      },
      {
        "args": [
          3
        ],
        "expected": 3
      },
      {
        "args": [
          5
        ],
        "expected": 8
      },
      {
        "args": [
          10
        ],
        "expected": 89
      },
      {
        "args": [
          30
        ],
        "expected": 1346269
      },
      {
        "args": [
          45
        ],
        "expected": 1836311903
      }
    ],
    "solution": {
      "javascript": "function climbStairs(n) {\n  let a = 1, b = 1;\n  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];\n  return b;\n}",
      "python": "def climbStairs(n):\n    a, b = 1, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b"
    }
  },
  {
    "id": "house-robber",
    "title": "House Robber",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Perampok melewati deretan rumah dengan uang nums[i]. Dua rumah bersebelahan tidak boleh dirampok bersamaan. Kembalikan jumlah uang maksimum.",
    "input": "Array nums",
    "output": "Uang maksimum",
    "constraints": [
      "0 <= panjang <= 100"
    ],
    "hint": "Di tiap rumah pilih: ambil (nilai + hasil dua rumah sebelumnya) atau lewati (hasil rumah sebelumnya).",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "rob",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3,
            1
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            2,
            7,
            9,
            3,
            1
          ]
        ],
        "expected": 12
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
            5
          ]
        ],
        "expected": 5
      },
      {
        "args": [
          [
            2,
            1,
            1,
            2
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            100,
            1,
            1,
            100
          ]
        ],
        "expected": 200
      },
      {
        "args": [
          [
            5,
            5,
            10,
            100,
            10,
            5
          ]
        ],
        "expected": 110
      }
    ],
    "solution": {
      "javascript": "function rob(nums) {\n  let prev = 0, cur = 0;\n  for (const x of nums) [prev, cur] = [cur, Math.max(cur, prev + x)];\n  return cur;\n}",
      "python": "def rob(nums):\n    prev = cur = 0\n    for x in nums:\n        prev, cur = cur, max(cur, prev + x)\n    return cur"
    }
  },
  {
    "id": "longest-increasing-subsequence",
    "title": "Longest Increasing Subsequence",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Kembalikan panjang subsequence naik tegas (strictly increasing) terpanjang. Subsequence tidak harus berurutan secara posisi, tetapi urutan relatifnya dipertahankan.",
    "input": "Array nums",
    "output": "Panjang LIS",
    "constraints": [
      "0 <= panjang <= 2500"
    ],
    "hint": "Pertahankan array \"tails\" dan gunakan binary search untuk menempatkan tiap angka (O(n log n)).",
    "time": "O(n log n)",
    "space": "O(n)",
    "fn": "lengthOfLIS",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            10,
            9,
            2,
            5,
            3,
            7,
            101,
            18
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            0,
            1,
            0,
            3,
            2,
            3
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            7,
            7,
            7,
            7
          ]
        ],
        "expected": 1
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
            1,
            3,
            6,
            7,
            9,
            4,
            10,
            5,
            6
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          [
            5,
            4,
            3,
            2,
            1
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            1,
            2,
            3,
            4,
            5
          ]
        ],
        "expected": 5
      }
    ],
    "solution": {
      "javascript": "function lengthOfLIS(nums) {\n  const tails = [];\n  for (const x of nums) {\n    let lo = 0, hi = tails.length;\n    while (lo < hi) {\n      const mid = (lo + hi) >> 1;\n      if (tails[mid] < x) lo = mid + 1; else hi = mid;\n    }\n    tails[lo] = x;\n  }\n  return tails.length;\n}",
      "python": "def lengthOfLIS(nums):\n    tails = []\n    for x in nums:\n        lo, hi = 0, len(tails)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            if tails[mid] < x:\n                lo = mid + 1\n            else:\n                hi = mid\n        if lo == len(tails):\n            tails.append(x)\n        else:\n            tails[lo] = x\n    return len(tails)"
    }
  },
  {
    "id": "knapsack-01",
    "title": "0/1 Knapsack",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Ada n barang dengan berat weights[i] dan nilai values[i]. Kapasitas tas capacity. Tiap barang hanya boleh diambil sekali. Kembalikan total nilai maksimum.",
    "input": "Array weights, array values, bilangan capacity",
    "output": "Nilai maksimum",
    "constraints": [
      "0 <= n <= 100",
      "0 <= capacity <= 1000"
    ],
    "hint": "dp[w] = nilai terbaik dengan kapasitas w. Untuk tiap barang, perbarui w dari besar ke kecil agar barang tidak dipakai dua kali.",
    "time": "O(n * capacity)",
    "space": "O(capacity)",
    "fn": "knapsack",
    "params": [
      "weights",
      "values",
      "capacity"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            3,
            4,
            5
          ],
          [
            1,
            4,
            5,
            7
          ],
          7
        ],
        "expected": 9
      },
      {
        "args": [
          [
            1,
            2,
            3
          ],
          [
            6,
            10,
            12
          ],
          5
        ],
        "expected": 22
      },
      {
        "args": [
          [
            5
          ],
          [
            10
          ],
          4
        ],
        "expected": 0
      },
      {
        "args": [
          [],
          [],
          10
        ],
        "expected": 0
      },
      {
        "args": [
          [
            2,
            3,
            4,
            5
          ],
          [
            3,
            4,
            5,
            6
          ],
          5
        ],
        "expected": 7
      },
      {
        "args": [
          [
            10,
            20,
            30
          ],
          [
            60,
            100,
            120
          ],
          50
        ],
        "expected": 220
      }
    ],
    "solution": {
      "javascript": "function knapsack(weights, values, capacity) {\n  const dp = new Array(capacity + 1).fill(0);\n  for (let i = 0; i < weights.length; i++) {\n    for (let w = capacity; w >= weights[i]; w--) {\n      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);\n    }\n  }\n  return dp[capacity];\n}",
      "python": "def knapsack(weights, values, capacity):\n    dp = [0] * (capacity + 1)\n    for i in range(len(weights)):\n        for w in range(capacity, weights[i] - 1, -1):\n            dp[w] = max(dp[w], dp[w - weights[i]] + values[i])\n    return dp[capacity]"
    }
  },
  {
    "id": "unique-paths-obstacles",
    "title": "Unique Paths II (Rintangan)",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Robot di kiri-atas grid hanya boleh bergerak ke kanan atau ke bawah menuju kanan-bawah. Sel bernilai 1 adalah rintangan, 0 adalah jalan. Hitung jumlah jalur berbeda.",
    "input": "Grid angka",
    "output": "Jumlah jalur",
    "constraints": [
      "1 <= baris, kolom <= 100"
    ],
    "hint": "dp[r][c] = dp[r-1][c] + dp[r][c-1], dan 0 jika sel adalah rintangan.",
    "time": "O(m * n)",
    "space": "O(n)",
    "fn": "uniquePathsObstacles",
    "params": [
      "grid"
    ],
    "tests": [
      {
        "args": [
          [
            [
              0,
              0,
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
              0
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
              1
            ],
            [
              0,
              0
            ]
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              1
            ]
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            [
              0
            ]
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              0,
              0
            ],
            [
              1,
              1
            ]
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            [
              0,
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0,
              0,
              0,
              0
            ]
          ]
        ],
        "expected": 28
      }
    ],
    "solution": {
      "javascript": "function uniquePathsObstacles(grid) {\n  const cols = grid[0].length;\n  const dp = new Array(cols).fill(0);\n  dp[0] = grid[0][0] === 1 ? 0 : 1;\n  for (let r = 0; r < grid.length; r++) {\n    for (let c = 0; c < cols; c++) {\n      if (grid[r][c] === 1) dp[c] = 0;\n      else if (c > 0) dp[c] += dp[c - 1];\n    }\n  }\n  return dp[cols - 1];\n}",
      "python": "def uniquePathsObstacles(grid):\n    cols = len(grid[0])\n    dp = [0] * cols\n    dp[0] = 0 if grid[0][0] == 1 else 1\n    for r in range(len(grid)):\n        for c in range(cols):\n            if grid[r][c] == 1:\n                dp[c] = 0\n            elif c > 0:\n                dp[c] += dp[c - 1]\n    return dp[cols - 1]"
    }
  },
  {
    "id": "partition-equal-subset",
    "title": "Partition Equal Subset Sum",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Tentukan apakah array angka positif bisa dibagi menjadi dua subset dengan jumlah yang sama.",
    "input": "Array nums",
    "output": "Boolean",
    "constraints": [
      "1 <= panjang <= 200",
      "1 <= nilai <= 100"
    ],
    "hint": "Jika total ganjil, mustahil. Selain itu, cari apakah ada subset berjumlah total / 2 (subset sum DP).",
    "time": "O(n * total)",
    "space": "O(total)",
    "fn": "canPartition",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            5,
            11,
            5
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            1,
            2,
            3,
            5
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            2,
            2
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            1
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            3,
            3,
            3,
            4,
            5
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            2
          ]
        ],
        "expected": false
      }
    ],
    "solution": {
      "javascript": "function canPartition(nums) {\n  const total = nums.reduce((a, b) => a + b, 0);\n  if (total % 2 !== 0) return false;\n  const target = total / 2;\n  const dp = new Array(target + 1).fill(false);\n  dp[0] = true;\n  for (const x of nums) {\n    for (let s = target; s >= x; s--) dp[s] = dp[s] || dp[s - x];\n  }\n  return dp[target];\n}",
      "python": "def canPartition(nums):\n    total = sum(nums)\n    if total % 2:\n        return False\n    target = total // 2\n    dp = [False] * (target + 1)\n    dp[0] = True\n    for x in nums:\n        for s in range(target, x - 1, -1):\n            dp[s] = dp[s] or dp[s - x]\n    return dp[target]"
    }
  },
  {
    "id": "decode-ways",
    "title": "Decode Ways",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Pesan huruf A-Z dikodekan menjadi angka: A = 1, B = 2, ..., Z = 26. Diberikan string angka s, hitung berapa banyak cara berbeda untuk mendekodekannya menjadi huruf. Angka dengan awalan 0 (seperti \"06\") tidak valid.",
    "input": "String digit s",
    "output": "Jumlah cara dekode",
    "constraints": [
      "1 <= panjang <= 100"
    ],
    "hint": "dp[i] = (dp[i-1] jika digit tunggal valid) + (dp[i-2] jika dua digit berada di 10..26).",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "numDecodings",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "12"
        ],
        "expected": 2
      },
      {
        "args": [
          "226"
        ],
        "expected": 3
      },
      {
        "args": [
          "06"
        ],
        "expected": 0
      },
      {
        "args": [
          "0"
        ],
        "expected": 0
      },
      {
        "args": [
          "10"
        ],
        "expected": 1
      },
      {
        "args": [
          "11106"
        ],
        "expected": 2
      },
      {
        "args": [
          "27"
        ],
        "expected": 1
      },
      {
        "args": [
          "2101"
        ],
        "expected": 1
      }
    ],
    "solution": {
      "javascript": "function numDecodings(s) {\n  if (!s.length || s[0] === '0') return 0;\n  let prev2 = 1, prev1 = 1;\n  for (let i = 1; i < s.length; i++) {\n    let cur = 0;\n    if (s[i] !== '0') cur += prev1;\n    const two = Number(s.slice(i - 1, i + 1));\n    if (two >= 10 && two <= 26) cur += prev2;\n    [prev2, prev1] = [prev1, cur];\n  }\n  return prev1;\n}",
      "python": "def numDecodings(s):\n    if not s or s[0] == '0':\n        return 0\n    prev2, prev1 = 1, 1\n    for i in range(1, len(s)):\n        cur = 0\n        if s[i] != '0':\n            cur += prev1\n        if 10 <= int(s[i - 1:i + 1]) <= 26:\n            cur += prev2\n        prev2, prev1 = prev1, cur\n    return prev1"
    }
  },
  {
    "id": "jump-game",
    "title": "Jump Game",
    "difficulty": "Medium",
    "category": "Greedy",
    "description": "nums[i] adalah lompatan maksimum dari indeks i. Mulai dari indeks 0, tentukan apakah kamu bisa mencapai indeks terakhir.",
    "input": "Array nums",
    "output": "Boolean",
    "constraints": [
      "1 <= panjang <= 10^4"
    ],
    "hint": "Greedy: pertahankan indeks terjauh yang bisa dicapai. Jika posisi saat ini melewatinya, gagal.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "canJump",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            2,
            3,
            1,
            1,
            4
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            3,
            2,
            1,
            0,
            4
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            0
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            0,
            1
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            2,
            0,
            0
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            1,
            1,
            1,
            0
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            4,
            0,
            0,
            0,
            0,
            0
          ]
        ],
        "expected": false
      }
    ],
    "solution": {
      "javascript": "function canJump(nums) {\n  let reach = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (i > reach) return false;\n    reach = Math.max(reach, i + nums[i]);\n  }\n  return true;\n}",
      "python": "def canJump(nums):\n    reach = 0\n    for i, x in enumerate(nums):\n        if i > reach:\n            return False\n        reach = max(reach, i + x)\n    return True"
    }
  },
  {
    "id": "jump-game-ii",
    "title": "Jump Game II",
    "difficulty": "Medium",
    "category": "Greedy",
    "description": "Sama seperti Jump Game, tetapi indeks terakhir dijamin bisa dicapai. Kembalikan jumlah lompatan minimum untuk sampai di sana.",
    "input": "Array nums",
    "output": "Jumlah lompatan minimum",
    "constraints": [
      "1 <= panjang <= 10^4"
    ],
    "hint": "Greedy seperti BFS per level: tiap level adalah jangkauan terjauh dari lompatan saat ini.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "minJumps",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            2,
            3,
            1,
            1,
            4
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            2,
            3,
            0,
            1,
            4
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
            1,
            2
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            1,
            1,
            1,
            1
          ]
        ],
        "expected": 3
      },
      {
        "args": [
          [
            5,
            9,
            3,
            2,
            1,
            0,
            2,
            3,
            3,
            1,
            0,
            0
          ]
        ],
        "expected": 3
      },
      {
        "args": [
          [
            10,
            1,
            1,
            1
          ]
        ],
        "expected": 1
      }
    ],
    "solution": {
      "javascript": "function minJumps(nums) {\n  let jumps = 0, end = 0, farthest = 0;\n  for (let i = 0; i < nums.length - 1; i++) {\n    farthest = Math.max(farthest, i + nums[i]);\n    if (i === end) { jumps++; end = farthest; }\n  }\n  return jumps;\n}",
      "python": "def minJumps(nums):\n    jumps = end = farthest = 0\n    for i in range(len(nums) - 1):\n        farthest = max(farthest, i + nums[i])\n        if i == end:\n            jumps += 1\n            end = farthest\n    return jumps"
    }
  },
  {
    "id": "word-break",
    "title": "Word Break",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Tentukan apakah string s bisa disusun dari satu atau lebih kata di dalam daftar words (kata boleh dipakai berulang kali).",
    "input": "String s dan array words",
    "output": "Boolean",
    "constraints": [
      "0 <= panjang s <= 300",
      "1 <= jumlah kata <= 1000"
    ],
    "hint": "dp[i] = true bila ada j < i dengan dp[j] true dan s[j:i] ada di daftar kata.",
    "time": "O(n^2)",
    "space": "O(n)",
    "fn": "wordBreak",
    "params": [
      "s",
      "words"
    ],
    "tests": [
      {
        "args": [
          "leetcode",
          [
            "leet",
            "code"
          ]
        ],
        "expected": true
      },
      {
        "args": [
          "applepenapple",
          [
            "apple",
            "pen"
          ]
        ],
        "expected": true
      },
      {
        "args": [
          "catsandog",
          [
            "cats",
            "dog",
            "sand",
            "and",
            "cat"
          ]
        ],
        "expected": false
      },
      {
        "args": [
          "a",
          [
            "b"
          ]
        ],
        "expected": false
      },
      {
        "args": [
          "",
          [
            "a"
          ]
        ],
        "expected": true
      },
      {
        "args": [
          "aaaaaaa",
          [
            "aaaa",
            "aaa"
          ]
        ],
        "expected": true
      },
      {
        "args": [
          "cars",
          [
            "car",
            "ca",
            "rs"
          ]
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function wordBreak(s, words) {\n  const dict = new Set(words);\n  const dp = new Array(s.length + 1).fill(false);\n  dp[0] = true;\n  for (let i = 1; i <= s.length; i++) {\n    for (let j = 0; j < i; j++) {\n      if (dp[j] && dict.has(s.slice(j, i))) { dp[i] = true; break; }\n    }\n  }\n  return dp[s.length];\n}",
      "python": "def wordBreak(s, words):\n    dictionary = set(words)\n    dp = [False] * (len(s) + 1)\n    dp[0] = True\n    for i in range(1, len(s) + 1):\n        for j in range(i):\n            if dp[j] and s[j:i] in dictionary:\n                dp[i] = True\n                break\n    return dp[len(s)]"
    }
  },
  {
    "id": "edit-distance",
    "title": "Edit Distance",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "description": "Hitung jumlah operasi minimum untuk mengubah string a menjadi b. Operasi yang diizinkan: sisip satu karakter, hapus satu karakter, atau ganti satu karakter.",
    "input": "Dua string a dan b",
    "output": "Jumlah operasi minimum",
    "constraints": [
      "0 <= panjang <= 500"
    ],
    "hint": "dp[i][j] = jarak antara a[:i] dan b[:j]. Jika karakter sama, ambil diagonal; selain itu 1 + min(sisip, hapus, ganti).",
    "time": "O(m * n)",
    "space": "O(m * n)",
    "fn": "editDistance",
    "params": [
      "a",
      "b"
    ],
    "tests": [
      {
        "args": [
          "horse",
          "ros"
        ],
        "expected": 3
      },
      {
        "args": [
          "intention",
          "execution"
        ],
        "expected": 5
      },
      {
        "args": [
          "",
          "abc"
        ],
        "expected": 3
      },
      {
        "args": [
          "abc",
          "abc"
        ],
        "expected": 0
      },
      {
        "args": [
          "a",
          ""
        ],
        "expected": 1
      },
      {
        "args": [
          "kitten",
          "sitting"
        ],
        "expected": 3
      },
      {
        "args": [
          "sunday",
          "saturday"
        ],
        "expected": 3
      }
    ],
    "solution": {
      "javascript": "function editDistance(a, b) {\n  const m = a.length, n = b.length;\n  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...new Array(n).fill(0)]);\n  for (let j = 0; j <= n; j++) dp[0][j] = j;\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      dp[i][j] = a[i - 1] === b[j - 1]\n        ? dp[i - 1][j - 1]\n        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);\n    }\n  }\n  return dp[m][n];\n}",
      "python": "def editDistance(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1):\n        dp[i][0] = i\n    for j in range(n + 1):\n        dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[m][n]"
    }
  },
  {
    "id": "longest-common-subsequence",
    "title": "Longest Common Subsequence",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Kembalikan panjang subsequence terpanjang yang muncul di kedua string (karakter tidak harus bersebelahan, tetapi urutannya dipertahankan).",
    "input": "Dua string a dan b",
    "output": "Panjang LCS",
    "constraints": [
      "0 <= panjang <= 1000"
    ],
    "hint": "Jika karakter sama, 1 + diagonal; selain itu ambil maksimum dari atas atau kiri.",
    "time": "O(m * n)",
    "space": "O(m * n)",
    "fn": "lcs",
    "params": [
      "a",
      "b"
    ],
    "tests": [
      {
        "args": [
          "abcde",
          "ace"
        ],
        "expected": 3
      },
      {
        "args": [
          "abc",
          "abc"
        ],
        "expected": 3
      },
      {
        "args": [
          "abc",
          "def"
        ],
        "expected": 0
      },
      {
        "args": [
          "",
          "x"
        ],
        "expected": 0
      },
      {
        "args": [
          "AGGTAB",
          "GXTXAYB"
        ],
        "expected": 4
      },
      {
        "args": [
          "bl",
          "yby"
        ],
        "expected": 1
      },
      {
        "args": [
          "oxcpqrsvwf",
          "shmtulqrypy"
        ],
        "expected": 2
      }
    ],
    "solution": {
      "javascript": "function lcs(a, b) {\n  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));\n  for (let i = 1; i <= a.length; i++) {\n    for (let j = 1; j <= b.length; j++) {\n      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);\n    }\n  }\n  return dp[a.length][b.length];\n}",
      "python": "def lcs(a, b):\n    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\n    for i in range(1, len(a) + 1):\n        for j in range(1, len(b) + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[len(a)][len(b)]"
    }
  },
  {
    "id": "coin-change-ways",
    "title": "Coin Change II (Hitung Kombinasi)",
    "difficulty": "Medium",
    "category": "Dynamic Programming",
    "description": "Hitung berapa banyak kombinasi koin berbeda yang jumlahnya tepat amount. Setiap jenis koin tersedia tak terbatas. Urutan koin tidak diperhitungkan (1+2 dan 2+1 dianggap sama).",
    "input": "Bilangan amount dan array coins",
    "output": "Jumlah kombinasi",
    "constraints": [
      "0 <= amount <= 5000",
      "1 <= jumlah jenis koin <= 300"
    ],
    "hint": "Letakkan loop koin di luar dan loop jumlah di dalam agar kombinasi tidak dihitung ganda.",
    "time": "O(amount * koin)",
    "space": "O(amount)",
    "fn": "coinWays",
    "params": [
      "amount",
      "coins"
    ],
    "tests": [
      {
        "args": [
          5,
          [
            1,
            2,
            5
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          3,
          [
            2
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          10,
          [
            10
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          0,
          [
            1
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          7,
          [
            2,
            3
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          10,
          [
            2,
            5,
            3,
            6
          ]
        ],
        "expected": 5
      },
      {
        "args": [
          100,
          [
            1,
            5,
            10,
            25
          ]
        ],
        "expected": 242
      }
    ],
    "solution": {
      "javascript": "function coinWays(amount, coins) {\n  const dp = new Array(amount + 1).fill(0);\n  dp[0] = 1;\n  for (const coin of coins) {\n    for (let a = coin; a <= amount; a++) dp[a] += dp[a - coin];\n  }\n  return dp[amount];\n}",
      "python": "def coinWays(amount, coins):\n    dp = [0] * (amount + 1)\n    dp[0] = 1\n    for coin in coins:\n        for a in range(coin, amount + 1):\n            dp[a] += dp[a - coin]\n    return dp[amount]"
    }
  },
  {
    "id": "single-number",
    "title": "Single Number",
    "difficulty": "Easy",
    "category": "Bit Manipulation",
    "description": "Setiap angka dalam array muncul dua kali kecuali satu angka yang hanya muncul sekali. Temukan angka itu dengan waktu O(n) dan memori O(1).",
    "input": "Array nums",
    "output": "Angka yang unik",
    "constraints": [
      "1 <= panjang <= 3 * 10^4 (ganjil)"
    ],
    "hint": "XOR semua angka: pasangan yang sama saling menghapus.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "singleNumber",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            2,
            2,
            1
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            4,
            1,
            2,
            1,
            2
          ]
        ],
        "expected": 4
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
            -1,
            -1,
            -2
          ]
        ],
        "expected": -2
      },
      {
        "args": [
          [
            7,
            3,
            5,
            3,
            5
          ]
        ],
        "expected": 7
      },
      {
        "args": [
          [
            0,
            9,
            0
          ]
        ],
        "expected": 9
      }
    ],
    "solution": {
      "javascript": "function singleNumber(nums) {\n  let x = 0;\n  for (const n of nums) x ^= n;\n  return x;\n}",
      "python": "def singleNumber(nums):\n    x = 0\n    for n in nums:\n        x ^= n\n    return x"
    }
  },
  {
    "id": "count-bits",
    "title": "Counting Bits",
    "difficulty": "Easy",
    "category": "Bit Manipulation",
    "description": "Untuk tiap bilangan i dari 0 sampai n, hitung jumlah bit 1 pada representasi biner i. Kembalikan sebagai array.",
    "input": "Bilangan n",
    "output": "Array jumlah bit",
    "constraints": [
      "0 <= n <= 10^5"
    ],
    "hint": "bits[i] = bits[i >> 1] + (i & 1): gunakan hasil yang sudah dihitung.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "countBits",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          0
        ],
        "expected": [
          0
        ]
      },
      {
        "args": [
          2
        ],
        "expected": [
          0,
          1,
          1
        ]
      },
      {
        "args": [
          5
        ],
        "expected": [
          0,
          1,
          1,
          2,
          1,
          2
        ]
      },
      {
        "args": [
          8
        ],
        "expected": [
          0,
          1,
          1,
          2,
          1,
          2,
          2,
          3,
          1
        ]
      },
      {
        "args": [
          16
        ],
        "expected": [
          0,
          1,
          1,
          2,
          1,
          2,
          2,
          3,
          1,
          2,
          2,
          3,
          2,
          3,
          3,
          4,
          1
        ]
      },
      {
        "args": [
          1
        ],
        "expected": [
          0,
          1
        ]
      }
    ],
    "solution": {
      "javascript": "function countBits(n) {\n  const bits = new Array(n + 1).fill(0);\n  for (let i = 1; i <= n; i++) bits[i] = bits[i >> 1] + (i & 1);\n  return bits;\n}",
      "python": "def countBits(n):\n    bits = [0] * (n + 1)\n    for i in range(1, n + 1):\n        bits[i] = bits[i >> 1] + (i & 1)\n    return bits"
    }
  },
  {
    "id": "power-function",
    "title": "Pow(x, n)",
    "difficulty": "Medium",
    "category": "Math",
    "description": "Implementasikan x pangkat n (n bilangan bulat, bisa negatif) tanpa memakai operator atau fungsi pangkat bawaan. Waktu yang diharapkan O(log n).",
    "input": "Bilangan x dan bilangan bulat n",
    "output": "x^n",
    "constraints": [
      "-100 < x < 100",
      "-2^31 <= n <= 2^31 - 1"
    ],
    "hint": "Exponentiation by squaring: bagi pangkat dua di tiap langkah. Untuk n negatif, pakai 1/x dan -n.",
    "time": "O(log n)",
    "space": "O(1)",
    "fn": "myPow",
    "params": [
      "x",
      "n"
    ],
    "tests": [
      {
        "args": [
          2,
          10
        ],
        "expected": 1024
      },
      {
        "args": [
          2,
          -2
        ],
        "expected": 0.25
      },
      {
        "args": [
          3,
          5
        ],
        "expected": 243
      },
      {
        "args": [
          5,
          0
        ],
        "expected": 1
      },
      {
        "args": [
          0.5,
          3
        ],
        "expected": 0.125
      },
      {
        "args": [
          -2,
          3
        ],
        "expected": -8
      },
      {
        "args": [
          1,
          1000000000
        ],
        "expected": 1
      },
      {
        "args": [
          2,
          -3
        ],
        "expected": 0.125
      }
    ],
    "solution": {
      "javascript": "function myPow(x, n) {\n  if (n < 0) { x = 1 / x; n = -n; }\n  let result = 1;\n  while (n > 0) {\n    if (n % 2 === 1) result *= x;\n    x *= x;\n    n = Math.floor(n / 2);\n  }\n  return result;\n}",
      "python": "def myPow(x, n):\n    if n < 0:\n        x = 1 / x\n        n = -n\n    result = 1\n    while n > 0:\n        if n % 2 == 1:\n            result *= x\n        x *= x\n        n //= 2\n    return result"
    }
  },
  {
    "id": "reverse-integer",
    "title": "Reverse Integer",
    "difficulty": "Medium",
    "category": "Math",
    "description": "Balik digit bilangan bulat x. Jika hasil membalik berada di luar rentang integer 32-bit bertanda [-2^31, 2^31 - 1], kembalikan 0.",
    "input": "Bilangan bulat x",
    "output": "Bilangan terbalik atau 0",
    "constraints": [
      "-2^31 <= x <= 2^31 - 1"
    ],
    "hint": "Ambil digit terakhir dengan modulo 10. Cek batas 32-bit di akhir.",
    "time": "O(log x)",
    "space": "O(1)",
    "fn": "reverseInteger",
    "params": [
      "x"
    ],
    "tests": [
      {
        "args": [
          123
        ],
        "expected": 321
      },
      {
        "args": [
          -123
        ],
        "expected": -321
      },
      {
        "args": [
          120
        ],
        "expected": 21
      },
      {
        "args": [
          0
        ],
        "expected": 0
      },
      {
        "args": [
          1534236469
        ],
        "expected": 0
      },
      {
        "args": [
          -2147483648
        ],
        "expected": 0
      },
      {
        "args": [
          2147483412
        ],
        "expected": 2143847412
      },
      {
        "args": [
          -10
        ],
        "expected": -1
      }
    ],
    "solution": {
      "javascript": "function reverseInteger(x) {\n  const sign = x < 0 ? -1 : 1;\n  let n = Math.abs(x), rev = 0;\n  while (n > 0) {\n    rev = rev * 10 + (n % 10);\n    n = Math.floor(n / 10);\n  }\n  rev *= sign;\n  return rev < -(2 ** 31) || rev > 2 ** 31 - 1 ? 0 : rev;\n}",
      "python": "def reverseInteger(x):\n    sign = -1 if x < 0 else 1\n    n, rev = abs(x), 0\n    while n > 0:\n        rev = rev * 10 + n % 10\n        n //= 10\n    rev *= sign\n    return 0 if rev < -(2 ** 31) or rev > 2 ** 31 - 1 else rev"
    }
  },
  {
    "id": "power-of-two",
    "title": "Power of Two",
    "difficulty": "Easy",
    "category": "Bit Manipulation",
    "description": "Kembalikan true jika n adalah pangkat dua (1, 2, 4, 8, ...). Cobalah menyelesaikannya tanpa loop.",
    "input": "Bilangan bulat n",
    "output": "Boolean",
    "constraints": [
      "-2^31 <= n <= 2^31 - 1"
    ],
    "hint": "Pangkat dua hanya punya satu bit 1, sehingga n & (n - 1) bernilai 0.",
    "time": "O(1)",
    "space": "O(1)",
    "fn": "isPowerOfTwo",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          1
        ],
        "expected": true
      },
      {
        "args": [
          16
        ],
        "expected": true
      },
      {
        "args": [
          3
        ],
        "expected": false
      },
      {
        "args": [
          0
        ],
        "expected": false
      },
      {
        "args": [
          -16
        ],
        "expected": false
      },
      {
        "args": [
          1024
        ],
        "expected": true
      },
      {
        "args": [
          218
        ],
        "expected": false
      },
      {
        "args": [
          1073741824
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function isPowerOfTwo(n) {\n  return n > 0 && (n & (n - 1)) === 0;\n}",
      "python": "def isPowerOfTwo(n):\n    return n > 0 and (n & (n - 1)) == 0"
    }
  },
  {
    "id": "happy-number",
    "title": "Happy Number",
    "difficulty": "Easy",
    "category": "Math",
    "description": "Bilangan bahagia: ganti bilangan dengan jumlah kuadrat tiap digitnya, ulangi terus. Jika akhirnya mencapai 1, ia bahagia; jika terjebak dalam siklus tanpa 1, ia tidak bahagia.",
    "input": "Bilangan bulat positif n",
    "output": "Boolean",
    "constraints": [
      "1 <= n <= 2^31 - 1"
    ],
    "hint": "Catat angka yang sudah muncul di sebuah set; jika muncul lagi, berarti siklus.",
    "time": "O(log n)",
    "space": "O(log n)",
    "fn": "isHappy",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          19
        ],
        "expected": true
      },
      {
        "args": [
          2
        ],
        "expected": false
      },
      {
        "args": [
          1
        ],
        "expected": true
      },
      {
        "args": [
          7
        ],
        "expected": true
      },
      {
        "args": [
          4
        ],
        "expected": false
      },
      {
        "args": [
          100
        ],
        "expected": true
      },
      {
        "args": [
          116
        ],
        "expected": false
      }
    ],
    "solution": {
      "javascript": "function isHappy(n) {\n  const seen = new Set();\n  while (n !== 1 && !seen.has(n)) {\n    seen.add(n);\n    let sum = 0;\n    while (n > 0) { const d = n % 10; sum += d * d; n = Math.floor(n / 10); }\n    n = sum;\n  }\n  return n === 1;\n}",
      "python": "def isHappy(n):\n    seen = set()\n    while n != 1 and n not in seen:\n        seen.add(n)\n        total = 0\n        while n > 0:\n            n, d = divmod(n, 10)\n            total += d * d\n        n = total\n    return n == 1"
    }
  },
  {
    "id": "integer-sqrt",
    "title": "Integer Square Root",
    "difficulty": "Easy",
    "category": "Binary Search",
    "description": "Kembalikan akar kuadrat dari x yang dibulatkan ke bawah, tanpa memakai fungsi sqrt atau pangkat bawaan.",
    "input": "Bilangan bulat x >= 0",
    "output": "Akar kuadrat bulat",
    "constraints": [
      "0 <= x <= 2^31 - 1"
    ],
    "hint": "Binary search pada rentang 0..x untuk nilai terbesar m dengan m * m <= x.",
    "time": "O(log x)",
    "space": "O(1)",
    "fn": "mySqrt",
    "params": [
      "x"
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
          4
        ],
        "expected": 2
      },
      {
        "args": [
          8
        ],
        "expected": 2
      },
      {
        "args": [
          15
        ],
        "expected": 3
      },
      {
        "args": [
          2147395599
        ],
        "expected": 46339
      },
      {
        "args": [
          26
        ],
        "expected": 5
      }
    ],
    "solution": {
      "javascript": "function mySqrt(x) {\n  let lo = 0, hi = x, ans = 0;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (mid * mid <= x) { ans = mid; lo = mid + 1; } else hi = mid - 1;\n  }\n  return ans;\n}",
      "python": "def mySqrt(x):\n    lo, hi, ans = 0, x, 0\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if mid * mid <= x:\n            ans = mid\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return ans"
    }
  },
  {
    "id": "count-primes",
    "title": "Count Primes (Sieve)",
    "difficulty": "Medium",
    "category": "Math",
    "description": "Hitung banyaknya bilangan prima yang lebih kecil dari n. Gunakan Sieve of Eratosthenes, bukan mengecek tiap bilangan satu per satu.",
    "input": "Bilangan bulat n",
    "output": "Jumlah prima < n",
    "constraints": [
      "0 <= n <= 5 * 10^6"
    ],
    "hint": "Tandai kelipatan tiap prima mulai dari p * p sebagai bukan prima.",
    "time": "O(n log log n)",
    "space": "O(n)",
    "fn": "countPrimes",
    "params": [
      "n"
    ],
    "tests": [
      {
        "args": [
          10
        ],
        "expected": 4
      },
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
        "expected": 0
      },
      {
        "args": [
          2
        ],
        "expected": 0
      },
      {
        "args": [
          3
        ],
        "expected": 1
      },
      {
        "args": [
          100
        ],
        "expected": 25
      },
      {
        "args": [
          1000
        ],
        "expected": 168
      },
      {
        "args": [
          20
        ],
        "expected": 8
      }
    ],
    "solution": {
      "javascript": "function countPrimes(n) {\n  if (n < 3) return 0;\n  const isPrime = new Array(n).fill(true);\n  isPrime[0] = isPrime[1] = false;\n  for (let p = 2; p * p < n; p++) {\n    if (!isPrime[p]) continue;\n    for (let m = p * p; m < n; m += p) isPrime[m] = false;\n  }\n  return isPrime.filter(Boolean).length;\n}",
      "python": "def countPrimes(n):\n    if n < 3:\n        return 0\n    is_prime = [True] * n\n    is_prime[0] = is_prime[1] = False\n    p = 2\n    while p * p < n:\n        if is_prime[p]:\n            for m in range(p * p, n, p):\n                is_prime[m] = False\n        p += 1\n    return sum(is_prime)"
    }
  },
  {
    "id": "pascal-triangle",
    "title": "Pascal's Triangle",
    "difficulty": "Easy",
    "category": "Math",
    "description": "Hasilkan numRows baris pertama segitiga Pascal. Tiap angka adalah jumlah dua angka di atasnya.",
    "input": "Bilangan numRows",
    "output": "Array of baris",
    "constraints": [
      "0 <= numRows <= 30"
    ],
    "hint": "Baris berikutnya dihitung dari baris sebelumnya: 1 di tepi, dan jumlah dua tetangga di tengah.",
    "time": "O(n^2)",
    "space": "O(n^2)",
    "fn": "generatePascal",
    "params": [
      "numRows"
    ],
    "tests": [
      {
        "args": [
          5
        ],
        "expected": [
          [
            1
          ],
          [
            1,
            1
          ],
          [
            1,
            2,
            1
          ],
          [
            1,
            3,
            3,
            1
          ],
          [
            1,
            4,
            6,
            4,
            1
          ]
        ]
      },
      {
        "args": [
          1
        ],
        "expected": [
          [
            1
          ]
        ]
      },
      {
        "args": [
          0
        ],
        "expected": []
      },
      {
        "args": [
          3
        ],
        "expected": [
          [
            1
          ],
          [
            1,
            1
          ],
          [
            1,
            2,
            1
          ]
        ]
      },
      {
        "args": [
          6
        ],
        "expected": [
          [
            1
          ],
          [
            1,
            1
          ],
          [
            1,
            2,
            1
          ],
          [
            1,
            3,
            3,
            1
          ],
          [
            1,
            4,
            6,
            4,
            1
          ],
          [
            1,
            5,
            10,
            10,
            5,
            1
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function generatePascal(numRows) {\n  const rows = [];\n  for (let i = 0; i < numRows; i++) {\n    const row = new Array(i + 1).fill(1);\n    for (let j = 1; j < i; j++) row[j] = rows[i - 1][j - 1] + rows[i - 1][j];\n    rows.push(row);\n  }\n  return rows;\n}",
      "python": "def generatePascal(numRows):\n    rows = []\n    for i in range(numRows):\n        row = [1] * (i + 1)\n        for j in range(1, i):\n            row[j] = rows[i - 1][j - 1] + rows[i - 1][j]\n        rows.append(row)\n    return rows"
    }
  },
  {
    "id": "excel-column-number",
    "title": "Excel Sheet Column Number",
    "difficulty": "Easy",
    "category": "Math",
    "description": "Ubah judul kolom Excel menjadi nomor kolomnya: A = 1, B = 2, ..., Z = 26, AA = 27, AB = 28, dan seterusnya.",
    "input": "String huruf besar",
    "output": "Nomor kolom",
    "constraints": [
      "1 <= panjang <= 7"
    ],
    "hint": "Ini seperti bilangan basis 26 dengan digit 1..26.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "titleToNumber",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "A"
        ],
        "expected": 1
      },
      {
        "args": [
          "AB"
        ],
        "expected": 28
      },
      {
        "args": [
          "ZY"
        ],
        "expected": 701
      },
      {
        "args": [
          "Z"
        ],
        "expected": 26
      },
      {
        "args": [
          "AAA"
        ],
        "expected": 703
      },
      {
        "args": [
          "FXSHRXW"
        ],
        "expected": 2147483647
      }
    ],
    "solution": {
      "javascript": "function titleToNumber(s) {\n  let n = 0;\n  for (const ch of s) n = n * 26 + (ch.charCodeAt(0) - 64);\n  return n;\n}",
      "python": "def titleToNumber(s):\n    n = 0\n    for ch in s:\n        n = n * 26 + (ord(ch) - 64)\n    return n"
    }
  },
  {
    "id": "add-binary",
    "title": "Add Binary",
    "difficulty": "Easy",
    "category": "String",
    "description": "Jumlahkan dua bilangan biner yang direpresentasikan sebagai string dan kembalikan hasilnya sebagai string biner. Jangan mengubah keseluruhan string menjadi angka.",
    "input": "Dua string biner a dan b",
    "output": "String biner hasil",
    "constraints": [
      "1 <= panjang <= 10^4"
    ],
    "hint": "Jumlahkan dari digit paling kanan sambil membawa carry, persis seperti penjumlahan di kertas.",
    "time": "O(max(m, n))",
    "space": "O(max(m, n))",
    "fn": "addBinary",
    "params": [
      "a",
      "b"
    ],
    "tests": [
      {
        "args": [
          "11",
          "1"
        ],
        "expected": "100"
      },
      {
        "args": [
          "1010",
          "1011"
        ],
        "expected": "10101"
      },
      {
        "args": [
          "0",
          "0"
        ],
        "expected": "0"
      },
      {
        "args": [
          "1",
          "111"
        ],
        "expected": "1000"
      },
      {
        "args": [
          "1111",
          "1111"
        ],
        "expected": "11110"
      },
      {
        "args": [
          "100",
          "110010"
        ],
        "expected": "110110"
      }
    ],
    "solution": {
      "javascript": "function addBinary(a, b) {\n  let i = a.length - 1, j = b.length - 1, carry = 0;\n  const out = [];\n  while (i >= 0 || j >= 0 || carry) {\n    const sum = (i >= 0 ? Number(a[i--]) : 0) + (j >= 0 ? Number(b[j--]) : 0) + carry;\n    out.push(sum % 2);\n    carry = Math.floor(sum / 2);\n  }\n  return out.reverse().join('');\n}",
      "python": "def addBinary(a, b):\n    i, j, carry = len(a) - 1, len(b) - 1, 0\n    out = []\n    while i >= 0 or j >= 0 or carry:\n        total = carry\n        if i >= 0:\n            total += int(a[i])\n            i -= 1\n        if j >= 0:\n            total += int(b[j])\n            j -= 1\n        out.append(str(total % 2))\n        carry = total // 2\n    return ''.join(reversed(out))"
    }
  },
  {
    "id": "valid-palindrome-clean",
    "title": "Valid Palindrome (Abaikan Simbol)",
    "difficulty": "Easy",
    "category": "String",
    "description": "Cek apakah string adalah palindrom setelah mengabaikan semua karakter selain huruf dan angka, serta tidak membedakan huruf besar/kecil.",
    "input": "String s",
    "output": "Boolean",
    "constraints": [
      "0 <= panjang <= 2 * 10^5"
    ],
    "hint": "Two pointers dari kedua ujung; lewati karakter yang bukan huruf/angka.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "isPalindromeClean",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "A man, a plan, a canal: Panama"
        ],
        "expected": true
      },
      {
        "args": [
          "race a car"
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
          " "
        ],
        "expected": true
      },
      {
        "args": [
          "0P"
        ],
        "expected": false
      },
      {
        "args": [
          "Was it a car or a cat I saw?"
        ],
        "expected": true
      },
      {
        "args": [
          "ab_a"
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function isPalindromeClean(s) {\n  const alnum = (ch) => /[a-z0-9]/i.test(ch);\n  let l = 0, r = s.length - 1;\n  while (l < r) {\n    while (l < r && !alnum(s[l])) l++;\n    while (l < r && !alnum(s[r])) r--;\n    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;\n    l++; r--;\n  }\n  return true;\n}",
      "python": "def isPalindromeClean(s):\n    l, r = 0, len(s) - 1\n    while l < r:\n        while l < r and not s[l].isalnum():\n            l += 1\n        while l < r and not s[r].isalnum():\n            r -= 1\n        if s[l].lower() != s[r].lower():\n            return False\n        l += 1\n        r -= 1\n    return True"
    }
  },
  {
    "id": "debug-binary-search",
    "title": "Debug: Binary Search Gagal",
    "difficulty": "Medium",
    "category": "Debugging",
    "description": "Fungsi findIndex seharusnya mengembalikan indeks target pada array terurut (atau -1). Kode awal punya bug pada kondisi loop sehingga kadang melewatkan elemen terakhir yang tersisa. Perbaiki.",
    "input": "Array terurut nums dan target",
    "output": "Indeks atau -1",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "Apa yang terjadi saat lo dan hi menunjuk elemen yang sama?",
    "time": "O(log n)",
    "space": "O(1)",
    "fn": "findIndex",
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
          5
        ],
        "expected": 2
      },
      {
        "args": [
          [
            4
          ],
          4
        ],
        "expected": 0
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
            1,
            2,
            3,
            4
          ],
          1
        ],
        "expected": 0
      },
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ],
          5
        ],
        "expected": -1
      },
      {
        "args": [
          [
            2,
            4,
            6,
            8,
            10,
            12
          ],
          12
        ],
        "expected": 5
      }
    ],
    "solution": {
      "javascript": "function findIndex(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}",
      "python": "def findIndex(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1"
    },
    "starter": {
      "javascript": "function findIndex(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}",
      "python": "def findIndex(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1"
    }
  },
  {
    "id": "debug-count-words",
    "title": "Debug: Hitung Kata",
    "difficulty": "Easy",
    "category": "Debugging",
    "description": "countWords seharusnya menghitung jumlah kata dalam teks (kata dipisah satu atau lebih spasi; spasi di awal/akhir diabaikan; teks kosong = 0). Kode awal memberi hasil salah pada spasi ganda dan teks kosong. Perbaiki.",
    "input": "String text",
    "output": "Jumlah kata",
    "constraints": [
      "0 <= panjang <= 10^5"
    ],
    "hint": "split(\" \") menghasilkan elemen kosong untuk spasi berurutan. Bagaimana cara memecah berdasarkan \"satu atau lebih spasi\"?",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "countWords",
    "params": [
      "text"
    ],
    "tests": [
      {
        "args": [
          "hello world"
        ],
        "expected": 2
      },
      {
        "args": [
          "  hello   world  "
        ],
        "expected": 2
      },
      {
        "args": [
          ""
        ],
        "expected": 0
      },
      {
        "args": [
          "one"
        ],
        "expected": 1
      },
      {
        "args": [
          "a b  c"
        ],
        "expected": 3
      },
      {
        "args": [
          "   "
        ],
        "expected": 0
      }
    ],
    "solution": {
      "javascript": "function countWords(text) {\n  const trimmed = text.trim();\n  return trimmed ? trimmed.split(/\\s+/).length : 0;\n}",
      "python": "def countWords(text):\n    return len(text.split())"
    },
    "starter": {
      "javascript": "function countWords(text) {\n  return text.split(' ').length;\n}",
      "python": "def countWords(text):\n    return len(text.split(' '))"
    }
  },
  {
    "id": "debug-flatten",
    "title": "Debug: Flatten Array Bersarang",
    "difficulty": "Medium",
    "category": "Debugging",
    "description": "flatten seharusnya meratakan array yang bersarang pada kedalaman berapa pun menjadi satu array datar. Kode awal hanya meratakan satu tingkat. Perbaiki.",
    "input": "Array bersarang arr",
    "output": "Array datar",
    "constraints": [
      "Kedalaman bersarang bisa lebih dari 2"
    ],
    "hint": "Jika elemen adalah array, ratakan juga isinya (rekursi).",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "flatten",
    "params": [
      "arr"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            [
              2,
              [
                3
              ]
            ],
            4
          ]
        ],
        "expected": [
          1,
          2,
          3,
          4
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
            1,
            2,
            3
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
          [
            [
              [
                [
                  1
                ]
              ]
            ]
          ]
        ],
        "expected": [
          1
        ]
      },
      {
        "args": [
          [
            1,
            [
              2,
              [
                3,
                [
                  4,
                  [
                    5
                  ]
                ]
              ]
            ]
          ]
        ],
        "expected": [
          1,
          2,
          3,
          4,
          5
        ]
      },
      {
        "args": [
          [
            [],
            [
              []
            ],
            [
              1
            ]
          ]
        ],
        "expected": [
          1
        ]
      }
    ],
    "solution": {
      "javascript": "function flatten(arr) {\n  const out = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) out.push(...flatten(item));\n    else out.push(item);\n  }\n  return out;\n}",
      "python": "def flatten(arr):\n    out = []\n    for item in arr:\n        if isinstance(item, list):\n            out.extend(flatten(item))\n        else:\n            out.append(item)\n    return out"
    },
    "starter": {
      "javascript": "function flatten(arr) {\n  return [].concat(...arr);\n}",
      "python": "def flatten(arr):\n    out = []\n    for item in arr:\n        if isinstance(item, list):\n            out.extend(item)\n        else:\n            out.append(item)\n    return out"
    }
  },
  {
    "id": "debug-average",
    "title": "Debug: Rata-rata",
    "difficulty": "Easy",
    "category": "Debugging",
    "description": "average seharusnya mengembalikan rata-rata angka dibulatkan 2 desimal, dan 0 untuk array kosong. Kode awal error pada array kosong. Perbaiki.",
    "input": "Array nums",
    "output": "Rata-rata (2 desimal)",
    "constraints": [
      "0 <= panjang <= 1000"
    ],
    "hint": "Apa yang terjadi bila panjang array 0? Tangani kasus itu lebih dulu.",
    "time": "O(n)",
    "space": "O(1)",
    "fn": "average",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ]
        ],
        "expected": 2.5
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
            5
          ]
        ],
        "expected": 5.0
      },
      {
        "args": [
          [
            1,
            2
          ]
        ],
        "expected": 1.5
      },
      {
        "args": [
          [
            10,
            20,
            25
          ]
        ],
        "expected": 18.33
      },
      {
        "args": [
          [
            -3,
            3
          ]
        ],
        "expected": 0.0
      }
    ],
    "solution": {
      "javascript": "function average(nums) {\n  if (nums.length === 0) return 0;\n  const total = nums.reduce((a, b) => a + b, 0);\n  return Math.round((total / nums.length) * 100) / 100;\n}",
      "python": "def average(nums):\n    if not nums:\n        return 0\n    return round(sum(nums) / len(nums), 2)"
    },
    "starter": {
      "javascript": "function average(nums) {\n  const total = nums.reduce((a, b) => a + b);\n  return Math.round((total / nums.length) * 100) / 100;\n}",
      "python": "def average(nums):\n    return round(sum(nums) / len(nums), 2)"
    }
  },
  {
    "id": "debug-merge-sorted",
    "title": "Debug: Gabung Dua Array Terurut",
    "difficulty": "Medium",
    "category": "Debugging",
    "description": "mergeSorted seharusnya menggabungkan dua array terurut menjadi satu array terurut. Kode awal kehilangan elemen pada kasus tertentu. Perbaiki.",
    "input": "Dua array terurut a dan b",
    "output": "Array terurut gabungan",
    "constraints": [
      "0 <= panjang tiap array <= 10^4"
    ],
    "hint": "Setelah salah satu array habis, bagaimana dengan sisa elemen di array lainnya?",
    "time": "O(n + m)",
    "space": "O(n + m)",
    "fn": "mergeSorted",
    "params": [
      "a",
      "b"
    ],
    "tests": [
      {
        "args": [
          [
            1,
            3,
            5
          ],
          [
            2,
            4,
            6
          ]
        ],
        "expected": [
          1,
          2,
          3,
          4,
          5,
          6
        ]
      },
      {
        "args": [
          [],
          [
            1
          ]
        ],
        "expected": [
          1
        ]
      },
      {
        "args": [
          [
            1,
            2,
            3
          ],
          []
        ],
        "expected": [
          1,
          2,
          3
        ]
      },
      {
        "args": [
          [
            1,
            1
          ],
          [
            1
          ]
        ],
        "expected": [
          1,
          1,
          1
        ]
      },
      {
        "args": [
          [
            5,
            6
          ],
          [
            1,
            2,
            3
          ]
        ],
        "expected": [
          1,
          2,
          3,
          5,
          6
        ]
      },
      {
        "args": [
          [
            1,
            10
          ],
          [
            2,
            3,
            4,
            5
          ]
        ],
        "expected": [
          1,
          2,
          3,
          4,
          5,
          10
        ]
      }
    ],
    "solution": {
      "javascript": "function mergeSorted(a, b) {\n  const res = [];\n  let i = 0, j = 0;\n  while (i < a.length && j < b.length) {\n    if (a[i] <= b[j]) res.push(a[i++]); else res.push(b[j++]);\n  }\n  while (i < a.length) res.push(a[i++]);\n  while (j < b.length) res.push(b[j++]);\n  return res;\n}",
      "python": "def mergeSorted(a, b):\n    res = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            res.append(a[i])\n            i += 1\n        else:\n            res.append(b[j])\n            j += 1\n    res.extend(a[i:])\n    res.extend(b[j:])\n    return res"
    },
    "starter": {
      "javascript": "function mergeSorted(a, b) {\n  const res = [];\n  let i = 0, j = 0;\n  while (i < a.length && j < b.length) {\n    if (a[i] <= b[j]) res.push(a[i++]); else res.push(b[j++]);\n  }\n  return res;\n}",
      "python": "def mergeSorted(a, b):\n    res = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            res.append(a[i])\n            i += 1\n        else:\n            res.append(b[j])\n            j += 1\n    return res"
    }
  },
  {
    "id": "debug-is-prime",
    "title": "Debug: Cek Bilangan Prima",
    "difficulty": "Medium",
    "category": "Debugging",
    "description": "checkPrime seharusnya mengembalikan true bila n prima. Kode awal salah menganggap kuadrat sempurna seperti 9, 25, dan 49 sebagai prima. Perbaiki.",
    "input": "Bilangan bulat n",
    "output": "Boolean",
    "constraints": [
      "0 <= n <= 10^9"
    ],
    "hint": "Batas loop i * i < n melewatkan kasus i * i == n. Bagaimana batas yang benar?",
    "time": "O(sqrt n)",
    "space": "O(1)",
    "fn": "checkPrime",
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
          9
        ],
        "expected": false
      },
      {
        "args": [
          25
        ],
        "expected": false
      },
      {
        "args": [
          1
        ],
        "expected": false
      },
      {
        "args": [
          17
        ],
        "expected": true
      },
      {
        "args": [
          49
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
          0
        ],
        "expected": false
      },
      {
        "args": [
          121
        ],
        "expected": false
      }
    ],
    "solution": {
      "javascript": "function checkPrime(n) {\n  if (n < 2) return false;\n  for (let i = 2; i * i <= n; i++) {\n    if (n % i === 0) return false;\n  }\n  return true;\n}",
      "python": "def checkPrime(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i += 1\n    return True"
    },
    "starter": {
      "javascript": "function checkPrime(n) {\n  if (n < 2) return false;\n  for (let i = 2; i * i < n; i++) {\n    if (n % i === 0) return false;\n  }\n  return true;\n}",
      "python": "def checkPrime(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i < n:\n        if n % i == 0:\n            return False\n        i += 1\n    return True"
    }
  },
  {
    "id": "regex-matching",
    "title": "Regular Expression Matching",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "description": "Implementasikan pencocokan pola dengan dukungan \".\" (cocok dengan satu karakter apa saja) dan \"*\" (nol atau lebih dari karakter sebelumnya). Pola harus cocok dengan SELURUH string s, bukan sebagian.",
    "input": "String s dan pola p",
    "output": "Boolean",
    "constraints": [
      "0 <= panjang s <= 20",
      "0 <= panjang p <= 20",
      "\"*\" selalu didahului karakter yang valid"
    ],
    "hint": "dp[i][j] = apakah s[:i] cocok dengan p[:j]. Untuk \"*\": pilih pakai nol kali (dp[i][j-2]) atau konsumsi satu karakter s (dp[i-1][j]).",
    "time": "O(m * n)",
    "space": "O(m * n)",
    "fn": "regexMatch",
    "params": [
      "s",
      "p"
    ],
    "tests": [
      {
        "args": [
          "aa",
          "a"
        ],
        "expected": false
      },
      {
        "args": [
          "aa",
          "a*"
        ],
        "expected": true
      },
      {
        "args": [
          "ab",
          ".*"
        ],
        "expected": true
      },
      {
        "args": [
          "aab",
          "c*a*b"
        ],
        "expected": true
      },
      {
        "args": [
          "mississippi",
          "mis*is*p*."
        ],
        "expected": false
      },
      {
        "args": [
          "",
          ".*"
        ],
        "expected": true
      },
      {
        "args": [
          "ab",
          ".*c"
        ],
        "expected": false
      },
      {
        "args": [
          "aaa",
          "ab*a*c*a"
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function regexMatch(s, p) {\n  const m = s.length, n = p.length;\n  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));\n  dp[0][0] = true;\n  for (let j = 2; j <= n; j++) if (p[j - 1] === '*') dp[0][j] = dp[0][j - 2];\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (p[j - 1] === '*') {\n        dp[i][j] = dp[i][j - 2] || ((p[j - 2] === '.' || p[j - 2] === s[i - 1]) && dp[i - 1][j]);\n      } else {\n        dp[i][j] = (p[j - 1] === '.' || p[j - 1] === s[i - 1]) && dp[i - 1][j - 1];\n      }\n    }\n  }\n  return dp[m][n];\n}",
      "python": "def regexMatch(s, p):\n    m, n = len(s), len(p)\n    dp = [[False] * (n + 1) for _ in range(m + 1)]\n    dp[0][0] = True\n    for j in range(2, n + 1):\n        if p[j - 1] == '*':\n            dp[0][j] = dp[0][j - 2]\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if p[j - 1] == '*':\n                dp[i][j] = dp[i][j - 2] or ((p[j - 2] == '.' or p[j - 2] == s[i - 1]) and dp[i - 1][j])\n            else:\n                dp[i][j] = (p[j - 1] == '.' or p[j - 1] == s[i - 1]) and dp[i - 1][j - 1]\n    return dp[m][n]"
    }
  },
  {
    "id": "wildcard-matching",
    "title": "Wildcard Matching",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "description": "Cocokkan string s dengan pola p yang mendukung \"?\" (tepat satu karakter apa saja) dan \"*\" (urutan karakter apa saja, termasuk kosong). Pola harus cocok dengan seluruh string.",
    "input": "String s dan pola p",
    "output": "Boolean",
    "constraints": [
      "0 <= panjang <= 2000"
    ],
    "hint": "\"*\" bisa kosong (dp[i][j-1]) atau menelan satu karakter lagi (dp[i-1][j]).",
    "time": "O(m * n)",
    "space": "O(m * n)",
    "fn": "wildcardMatch",
    "params": [
      "s",
      "p"
    ],
    "tests": [
      {
        "args": [
          "aa",
          "a"
        ],
        "expected": false
      },
      {
        "args": [
          "aa",
          "*"
        ],
        "expected": true
      },
      {
        "args": [
          "cb",
          "?a"
        ],
        "expected": false
      },
      {
        "args": [
          "adceb",
          "*a*b"
        ],
        "expected": true
      },
      {
        "args": [
          "acdcb",
          "a*c?b"
        ],
        "expected": false
      },
      {
        "args": [
          "",
          "*"
        ],
        "expected": true
      },
      {
        "args": [
          "",
          "?"
        ],
        "expected": false
      },
      {
        "args": [
          "abcabczzzde",
          "*abc???de*"
        ],
        "expected": true
      }
    ],
    "solution": {
      "javascript": "function wildcardMatch(s, p) {\n  const m = s.length, n = p.length;\n  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));\n  dp[0][0] = true;\n  for (let j = 1; j <= n; j++) if (p[j - 1] === '*') dp[0][j] = dp[0][j - 1];\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (p[j - 1] === '*') dp[i][j] = dp[i][j - 1] || dp[i - 1][j];\n      else if (p[j - 1] === '?' || p[j - 1] === s[i - 1]) dp[i][j] = dp[i - 1][j - 1];\n    }\n  }\n  return dp[m][n];\n}",
      "python": "def wildcardMatch(s, p):\n    m, n = len(s), len(p)\n    dp = [[False] * (n + 1) for _ in range(m + 1)]\n    dp[0][0] = True\n    for j in range(1, n + 1):\n        if p[j - 1] == '*':\n            dp[0][j] = dp[0][j - 1]\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if p[j - 1] == '*':\n                dp[i][j] = dp[i][j - 1] or dp[i - 1][j]\n            elif p[j - 1] == '?' or p[j - 1] == s[i - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n    return dp[m][n]"
    }
  },
  {
    "id": "merge-k-sorted-lists",
    "title": "Merge k Sorted Lists",
    "difficulty": "Hard",
    "category": "Linked List",
    "description": "Gabungkan k linked list terurut ({value, next}; Python: dict) menjadi satu linked list terurut. Kembalikan head hasil.",
    "input": "Array of head (bisa ada list kosong)",
    "output": "Head hasil",
    "constraints": [
      "0 <= k <= 10^4"
    ],
    "hint": "Gabungkan berpasangan (divide and conquer) atau pakai min-heap. Pendekatan berpasangan menghasilkan O(N log k).",
    "time": "O(N log k)",
    "space": "O(1) tambahan",
    "fn": "mergeKLists",
    "params": [
      "lists"
    ],
    "tests": [
      {
        "args": [
          [
            {
              "value": 1,
              "next": {
                "value": 4,
                "next": {
                  "value": 5,
                  "next": null
                }
              }
            },
            {
              "value": 1,
              "next": {
                "value": 3,
                "next": {
                  "value": 4,
                  "next": null
                }
              }
            },
            {
              "value": 2,
              "next": {
                "value": 6,
                "next": null
              }
            }
          ]
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 3,
                "next": {
                  "value": 4,
                  "next": {
                    "value": 4,
                    "next": {
                      "value": 5,
                      "next": {
                        "value": 6,
                        "next": null
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      {
        "args": [
          []
        ],
        "expected": null
      },
      {
        "args": [
          [
            null
          ]
        ],
        "expected": null
      },
      {
        "args": [
          [
            {
              "value": 1,
              "next": null
            },
            {
              "value": 0,
              "next": null
            }
          ]
        ],
        "expected": {
          "value": 0,
          "next": {
            "value": 1,
            "next": null
          }
        }
      },
      {
        "args": [
          [
            {
              "value": 5,
              "next": {
                "value": 10,
                "next": null
              }
            },
            {
              "value": 1,
              "next": {
                "value": 2,
                "next": {
                  "value": 3,
                  "next": null
                }
              }
            },
            null,
            {
              "value": 4,
              "next": null
            }
          ]
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 2,
            "next": {
              "value": 3,
              "next": {
                "value": 4,
                "next": {
                  "value": 5,
                  "next": {
                    "value": 10,
                    "next": null
                  }
                }
              }
            }
          }
        }
      },
      {
        "args": [
          [
            {
              "value": 2,
              "next": null
            },
            {
              "value": 1,
              "next": null
            },
            {
              "value": 3,
              "next": null
            },
            {
              "value": 0,
              "next": null
            },
            {
              "value": 4,
              "next": null
            }
          ]
        ],
        "expected": {
          "value": 0,
          "next": {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 3,
                "next": {
                  "value": 4,
                  "next": null
                }
              }
            }
          }
        }
      }
    ],
    "solution": {
      "javascript": "function mergeKLists(lists) {\n  const merge = (a, b) => {\n    const dummy = { value: 0, next: null };\n    let tail = dummy;\n    while (a && b) {\n      if (a.value <= b.value) { tail.next = a; a = a.next; } else { tail.next = b; b = b.next; }\n      tail = tail.next;\n    }\n    tail.next = a || b;\n    return dummy.next;\n  };\n  if (!lists.length) return null;\n  let cur = [...lists];\n  while (cur.length > 1) {\n    const next = [];\n    for (let i = 0; i < cur.length; i += 2) next.push(i + 1 < cur.length ? merge(cur[i], cur[i + 1]) : cur[i]);\n    cur = next;\n  }\n  return cur[0];\n}",
      "python": "def mergeKLists(lists):\n    def merge(a, b):\n        dummy = {'value': 0, 'next': None}\n        tail = dummy\n        while a and b:\n            if a['value'] <= b['value']:\n                tail['next'], a = a, a['next']\n            else:\n                tail['next'], b = b, b['next']\n            tail = tail['next']\n        tail['next'] = a or b\n        return dummy['next']\n\n    if not lists:\n        return None\n    cur = list(lists)\n    while len(cur) > 1:\n        nxt = []\n        for i in range(0, len(cur), 2):\n            nxt.append(merge(cur[i], cur[i + 1]) if i + 1 < len(cur) else cur[i])\n        cur = nxt\n    return cur[0]"
    }
  },
  {
    "id": "reverse-nodes-k-group",
    "title": "Reverse Nodes in k-Group",
    "difficulty": "Hard",
    "category": "Linked List",
    "description": "Balik node linked list ({value, next}; Python: dict) dalam kelompok berukuran k. Jika sisa node di akhir kurang dari k, biarkan apa adanya. Hanya boleh mengubah pointer, bukan nilai node.",
    "input": "head dan bilangan k",
    "output": "Head hasil",
    "constraints": [
      "0 <= panjang <= 5000",
      "1 <= k <= panjang"
    ],
    "hint": "Cek apakah masih ada k node. Jika ya, balik k node dan sambungkan dengan hasil rekursi untuk sisanya.",
    "time": "O(n)",
    "space": "O(n / k) untuk rekursi",
    "fn": "reverseKGroup",
    "params": [
      "head",
      "k"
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
                "next": {
                  "value": 4,
                  "next": {
                    "value": 5,
                    "next": null
                  }
                }
              }
            }
          },
          2
        ],
        "expected": {
          "value": 2,
          "next": {
            "value": 1,
            "next": {
              "value": 4,
              "next": {
                "value": 3,
                "next": {
                  "value": 5,
                  "next": null
                }
              }
            }
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 3,
                "next": {
                  "value": 4,
                  "next": {
                    "value": 5,
                    "next": null
                  }
                }
              }
            }
          },
          3
        ],
        "expected": {
          "value": 3,
          "next": {
            "value": 2,
            "next": {
              "value": 1,
              "next": {
                "value": 4,
                "next": {
                  "value": 5,
                  "next": null
                }
              }
            }
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": null
          },
          1
        ],
        "expected": {
          "value": 1,
          "next": null
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": null
            }
          },
          1
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 2,
            "next": null
          }
        }
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 3,
                "next": {
                  "value": 4,
                  "next": null
                }
              }
            }
          },
          4
        ],
        "expected": {
          "value": 4,
          "next": {
            "value": 3,
            "next": {
              "value": 2,
              "next": {
                "value": 1,
                "next": null
              }
            }
          }
        }
      },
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
          },
          4
        ],
        "expected": {
          "value": 1,
          "next": {
            "value": 2,
            "next": {
              "value": 3,
              "next": null
            }
          }
        }
      },
      {
        "args": [
          null,
          2
        ],
        "expected": null
      },
      {
        "args": [
          {
            "value": 1,
            "next": {
              "value": 2,
              "next": {
                "value": 3,
                "next": {
                  "value": 4,
                  "next": {
                    "value": 5,
                    "next": {
                      "value": 6,
                      "next": {
                        "value": 7,
                        "next": null
                      }
                    }
                  }
                }
              }
            }
          },
          3
        ],
        "expected": {
          "value": 3,
          "next": {
            "value": 2,
            "next": {
              "value": 1,
              "next": {
                "value": 6,
                "next": {
                  "value": 5,
                  "next": {
                    "value": 4,
                    "next": {
                      "value": 7,
                      "next": null
                    }
                  }
                }
              }
            }
          }
        }
      }
    ],
    "solution": {
      "javascript": "function reverseKGroup(head, k) {\n  let count = 0, node = head;\n  while (node && count < k) { node = node.next; count++; }\n  if (count < k) return head;\n  let prev = reverseKGroup(node, k), cur = head;\n  for (let i = 0; i < k; i++) {\n    const next = cur.next;\n    cur.next = prev;\n    prev = cur;\n    cur = next;\n  }\n  return prev;\n}",
      "python": "def reverseKGroup(head, k):\n    count, node = 0, head\n    while node and count < k:\n        node = node['next']\n        count += 1\n    if count < k:\n        return head\n    prev, cur = reverseKGroup(node, k), head\n    for _ in range(k):\n        nxt = cur['next']\n        cur['next'] = prev\n        prev = cur\n        cur = nxt\n    return prev"
    }
  },
  {
    "id": "longest-valid-parentheses",
    "title": "Longest Valid Parentheses",
    "difficulty": "Hard",
    "category": "Stack",
    "description": "String hanya berisi \"(\" dan \")\". Kembalikan panjang substring kurung valid (berpasangan dan bersarang benar) yang terpanjang.",
    "input": "String s",
    "output": "Panjang terpanjang",
    "constraints": [
      "0 <= panjang <= 3 * 10^4"
    ],
    "hint": "Stack menyimpan indeks. Mulai dengan -1 sebagai dasar, dan hitung panjang dari indeks di puncak stack.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "longestValidParentheses",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "(()"
        ],
        "expected": 2
      },
      {
        "args": [
          ")()())"
        ],
        "expected": 4
      },
      {
        "args": [
          ""
        ],
        "expected": 0
      },
      {
        "args": [
          "()(())"
        ],
        "expected": 6
      },
      {
        "args": [
          "(()()"
        ],
        "expected": 4
      },
      {
        "args": [
          "))(("
        ],
        "expected": 0
      },
      {
        "args": [
          "()(()"
        ],
        "expected": 2
      },
      {
        "args": [
          "()()"
        ],
        "expected": 4
      }
    ],
    "solution": {
      "javascript": "function longestValidParentheses(s) {\n  const stack = [-1];\n  let best = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (s[i] === '(') stack.push(i);\n    else {\n      stack.pop();\n      if (!stack.length) stack.push(i);\n      else best = Math.max(best, i - stack[stack.length - 1]);\n    }\n  }\n  return best;\n}",
      "python": "def longestValidParentheses(s):\n    stack = [-1]\n    best = 0\n    for i, ch in enumerate(s):\n        if ch == '(':\n            stack.append(i)\n        else:\n            stack.pop()\n            if not stack:\n                stack.append(i)\n            else:\n                best = max(best, i - stack[-1])\n    return best"
    }
  },
  {
    "id": "maximal-rectangle",
    "title": "Maximal Rectangle",
    "difficulty": "Hard",
    "category": "Stack",
    "description": "Matriks biner direpresentasikan sebagai array string berisi \"0\" dan \"1\". Cari luas persegi panjang terbesar yang seluruhnya berisi \"1\".",
    "input": "Array string matrix",
    "output": "Luas terbesar",
    "constraints": [
      "0 <= baris, kolom <= 200"
    ],
    "hint": "Ubah tiap baris menjadi histogram tinggi kumulatif, lalu pakai solusi Largest Rectangle in Histogram.",
    "time": "O(m * n)",
    "space": "O(n)",
    "fn": "maximalRectangle",
    "params": [
      "matrix"
    ],
    "tests": [
      {
        "args": [
          [
            "10100",
            "10111",
            "11111",
            "10010"
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          [
            "0"
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            "1"
          ]
        ],
        "expected": 1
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
            "11",
            "11"
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            "00",
            "00"
          ]
        ],
        "expected": 0
      },
      {
        "args": [
          [
            "1101",
            "1101",
            "1111"
          ]
        ],
        "expected": 6
      }
    ],
    "solution": {
      "javascript": "function maximalRectangle(matrix) {\n  if (!matrix.length) return 0;\n  const n = matrix[0].length;\n  const heights = new Array(n).fill(0);\n  let best = 0;\n  for (const row of matrix) {\n    for (let j = 0; j < n; j++) heights[j] = row[j] === '1' ? heights[j] + 1 : 0;\n    const stack = [];\n    for (let i = 0; i <= n; i++) {\n      const cur = i === n ? 0 : heights[i];\n      while (stack.length && cur < heights[stack[stack.length - 1]]) {\n        const h = heights[stack.pop()];\n        const left = stack.length ? stack[stack.length - 1] : -1;\n        best = Math.max(best, h * (i - left - 1));\n      }\n      stack.push(i);\n    }\n  }\n  return best;\n}",
      "python": "def maximalRectangle(matrix):\n    if not matrix:\n        return 0\n    n = len(matrix[0])\n    heights = [0] * n\n    best = 0\n    for row in matrix:\n        for j in range(n):\n            heights[j] = heights[j] + 1 if row[j] == '1' else 0\n        stack = []\n        for i in range(n + 1):\n            cur = 0 if i == n else heights[i]\n            while stack and cur < heights[stack[-1]]:\n                h = heights[stack.pop()]\n                left = stack[-1] if stack else -1\n                best = max(best, h * (i - left - 1))\n            stack.append(i)\n    return best"
    }
  },
  {
    "id": "alien-dictionary",
    "title": "Alien Dictionary",
    "difficulty": "Hard",
    "category": "Graph",
    "description": "Daftar kata diurutkan menurut kamus bahasa alien yang alfabetnya tidak diketahui. Tentukan urutan huruf alien. Jika ada beberapa urutan valid, kembalikan yang paling kecil secara leksikografis. Kembalikan string kosong jika tidak valid (ada siklus, atau kata lebih panjang mendahului awalannya).",
    "input": "Array words",
    "output": "String urutan huruf atau \"\"",
    "constraints": [
      "1 <= jumlah kata <= 100"
    ],
    "hint": "Bandingkan kata bersebelahan untuk menemukan edge antar huruf, lalu topological sort. Pilih huruf terkecil yang siap di tiap langkah.",
    "time": "O(total huruf + huruf * log)",
    "space": "O(huruf)",
    "fn": "alienOrder",
    "params": [
      "words"
    ],
    "tests": [
      {
        "args": [
          [
            "wrt",
            "wrf",
            "er",
            "ett",
            "rftt"
          ]
        ],
        "expected": "wertf"
      },
      {
        "args": [
          [
            "z",
            "x"
          ]
        ],
        "expected": "zx"
      },
      {
        "args": [
          [
            "z",
            "x",
            "z"
          ]
        ],
        "expected": ""
      },
      {
        "args": [
          [
            "z",
            "z"
          ]
        ],
        "expected": "z"
      },
      {
        "args": [
          [
            "abc",
            "ab"
          ]
        ],
        "expected": ""
      },
      {
        "args": [
          [
            "ab",
            "adc"
          ]
        ],
        "expected": "abcd"
      },
      {
        "args": [
          [
            "x"
          ]
        ],
        "expected": "x"
      },
      {
        "args": [
          [
            "ba",
            "bc",
            "ac",
            "cab"
          ]
        ],
        "expected": "bac"
      }
    ],
    "solution": {
      "javascript": "function alienOrder(words) {\n  const adj = new Map(), indegree = new Map();\n  for (const w of words) for (const ch of w) if (!adj.has(ch)) { adj.set(ch, new Set()); indegree.set(ch, 0); }\n  for (let i = 0; i + 1 < words.length; i++) {\n    const a = words[i], b = words[i + 1];\n    let j = 0;\n    while (j < a.length && j < b.length && a[j] === b[j]) j++;\n    if (j === Math.min(a.length, b.length)) {\n      if (a.length > b.length) return '';\n      continue;\n    }\n    if (!adj.get(a[j]).has(b[j])) { adj.get(a[j]).add(b[j]); indegree.set(b[j], indegree.get(b[j]) + 1); }\n  }\n  const ready = [...indegree.keys()].filter(c => indegree.get(c) === 0).sort();\n  let order = '';\n  while (ready.length) {\n    const c = ready.shift();\n    order += c;\n    for (const next of adj.get(c)) {\n      indegree.set(next, indegree.get(next) - 1);\n      if (indegree.get(next) === 0) ready.push(next);\n    }\n    ready.sort();\n  }\n  return order.length === indegree.size ? order : '';\n}",
      "python": "def alienOrder(words):\n    adj, indegree = {}, {}\n    for w in words:\n        for ch in w:\n            if ch not in adj:\n                adj[ch] = set()\n                indegree[ch] = 0\n    for a, b in zip(words, words[1:]):\n        j = 0\n        while j < min(len(a), len(b)) and a[j] == b[j]:\n            j += 1\n        if j == min(len(a), len(b)):\n            if len(a) > len(b):\n                return ''\n            continue\n        if b[j] not in adj[a[j]]:\n            adj[a[j]].add(b[j])\n            indegree[b[j]] += 1\n    ready = sorted(c for c in indegree if indegree[c] == 0)\n    order = ''\n    while ready:\n        c = ready.pop(0)\n        order += c\n        for nxt in adj[c]:\n            indegree[nxt] -= 1\n            if indegree[nxt] == 0:\n                ready.append(nxt)\n        ready.sort()\n    return order if len(order) == len(indegree) else ''"
    }
  },
  {
    "id": "cheapest-flights-k-stops",
    "title": "Cheapest Flights Within K Stops",
    "difficulty": "Hard",
    "category": "Graph",
    "description": "Ada n kota (0..n-1) dan penerbangan berarah flights[i] = [dari, ke, harga]. Cari harga termurah dari src ke dst dengan paling banyak k perhentian di antaranya (maksimal k + 1 penerbangan). Kembalikan -1 jika tidak mungkin.",
    "input": "n, array flights, src, dst, k",
    "output": "Harga termurah atau -1",
    "constraints": [
      "1 <= n <= 100",
      "0 <= k < n"
    ],
    "hint": "Bellman-Ford yang dibatasi k + 1 putaran; gunakan salinan jarak tiap putaran agar tidak melompati batas.",
    "time": "O(k * E)",
    "space": "O(n)",
    "fn": "cheapestFlight",
    "params": [
      "n",
      "flights",
      "src",
      "dst",
      "k"
    ],
    "tests": [
      {
        "args": [
          4,
          [
            [
              0,
              1,
              100
            ],
            [
              1,
              2,
              100
            ],
            [
              2,
              0,
              100
            ],
            [
              1,
              3,
              600
            ],
            [
              2,
              3,
              200
            ]
          ],
          0,
          3,
          1
        ],
        "expected": 700
      },
      {
        "args": [
          4,
          [
            [
              0,
              1,
              100
            ],
            [
              1,
              2,
              100
            ],
            [
              2,
              0,
              100
            ],
            [
              1,
              3,
              600
            ],
            [
              2,
              3,
              200
            ]
          ],
          0,
          3,
          0
        ],
        "expected": -1
      },
      {
        "args": [
          3,
          [
            [
              0,
              1,
              100
            ],
            [
              1,
              2,
              100
            ],
            [
              0,
              2,
              500
            ]
          ],
          0,
          2,
          1
        ],
        "expected": 200
      },
      {
        "args": [
          3,
          [
            [
              0,
              1,
              100
            ],
            [
              1,
              2,
              100
            ],
            [
              0,
              2,
              500
            ]
          ],
          0,
          2,
          0
        ],
        "expected": 500
      },
      {
        "args": [
          2,
          [],
          0,
          1,
          0
        ],
        "expected": -1
      },
      {
        "args": [
          5,
          [
            [
              0,
              1,
              5
            ],
            [
              1,
              2,
              5
            ],
            [
              0,
              3,
              2
            ],
            [
              3,
              1,
              2
            ],
            [
              1,
              4,
              1
            ],
            [
              4,
              2,
              1
            ]
          ],
          0,
          2,
          2
        ],
        "expected": 7
      }
    ],
    "solution": {
      "javascript": "function cheapestFlight(n, flights, src, dst, k) {\n  let dist = new Array(n).fill(Infinity);\n  dist[src] = 0;\n  for (let i = 0; i <= k; i++) {\n    const next = [...dist];\n    for (const [u, v, w] of flights) {\n      if (dist[u] !== Infinity && dist[u] + w < next[v]) next[v] = dist[u] + w;\n    }\n    dist = next;\n  }\n  return dist[dst] === Infinity ? -1 : dist[dst];\n}",
      "python": "def cheapestFlight(n, flights, src, dst, k):\n    inf = float('inf')\n    dist = [inf] * n\n    dist[src] = 0\n    for _ in range(k + 1):\n        nxt = dist[:]\n        for u, v, w in flights:\n            if dist[u] != inf and dist[u] + w < nxt[v]:\n                nxt[v] = dist[u] + w\n        dist = nxt\n    return -1 if dist[dst] == inf else dist[dst]"
    }
  },
  {
    "id": "palindrome-partition-min-cuts",
    "title": "Palindrome Partitioning (Potongan Minimum)",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "description": "Potong string s menjadi bagian-bagian yang masing-masing adalah palindrom. Kembalikan jumlah potongan minimum yang dibutuhkan.",
    "input": "String s",
    "output": "Jumlah potongan minimum",
    "constraints": [
      "0 <= panjang <= 2000"
    ],
    "hint": "Gabungkan dua DP: tabel apakah s[j..i] palindrom, dan cut[i] = potongan minimum untuk s[:i + 1].",
    "time": "O(n^2)",
    "space": "O(n^2)",
    "fn": "minCut",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "aab"
        ],
        "expected": 1
      },
      {
        "args": [
          "a"
        ],
        "expected": 0
      },
      {
        "args": [
          "ab"
        ],
        "expected": 1
      },
      {
        "args": [
          "aaaa"
        ],
        "expected": 0
      },
      {
        "args": [
          "abcba"
        ],
        "expected": 0
      },
      {
        "args": [
          "ababbbabbaba"
        ],
        "expected": 3
      },
      {
        "args": [
          "cdd"
        ],
        "expected": 1
      },
      {
        "args": [
          "noonabbad"
        ],
        "expected": 2
      }
    ],
    "solution": {
      "javascript": "function minCut(s) {\n  const n = s.length;\n  if (!n) return 0;\n  const pal = Array.from({ length: n }, () => new Array(n).fill(false));\n  const cut = new Array(n).fill(0);\n  for (let i = 0; i < n; i++) {\n    cut[i] = i;\n    for (let j = 0; j <= i; j++) {\n      if (s[j] === s[i] && (i - j < 2 || pal[j + 1][i - 1])) {\n        pal[j][i] = true;\n        cut[i] = j === 0 ? 0 : Math.min(cut[i], cut[j - 1] + 1);\n      }\n    }\n  }\n  return cut[n - 1];\n}",
      "python": "def minCut(s):\n    n = len(s)\n    if not n:\n        return 0\n    pal = [[False] * n for _ in range(n)]\n    cut = [0] * n\n    for i in range(n):\n        cut[i] = i\n        for j in range(i + 1):\n            if s[j] == s[i] and (i - j < 2 or pal[j + 1][i - 1]):\n                pal[j][i] = True\n                cut[i] = 0 if j == 0 else min(cut[i], cut[j - 1] + 1)\n    return cut[n - 1]"
    }
  },
  {
    "id": "distinct-subsequences",
    "title": "Distinct Subsequences",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "description": "Hitung berapa banyak subsequence berbeda dari s yang sama persis dengan t. Subsequence diperoleh dengan menghapus nol atau lebih karakter tanpa mengubah urutan.",
    "input": "String s dan t",
    "output": "Jumlah subsequence",
    "constraints": [
      "0 <= panjang <= 1000"
    ],
    "hint": "dp[j] = jumlah cara membentuk t[:j]. Untuk tiap karakter s, perbarui j dari besar ke kecil.",
    "time": "O(m * n)",
    "space": "O(n)",
    "fn": "numDistinct",
    "params": [
      "s",
      "t"
    ],
    "tests": [
      {
        "args": [
          "rabbbit",
          "rabbit"
        ],
        "expected": 3
      },
      {
        "args": [
          "babgbag",
          "bag"
        ],
        "expected": 5
      },
      {
        "args": [
          "a",
          "a"
        ],
        "expected": 1
      },
      {
        "args": [
          "a",
          "b"
        ],
        "expected": 0
      },
      {
        "args": [
          "abc",
          ""
        ],
        "expected": 1
      },
      {
        "args": [
          "aaa",
          "aa"
        ],
        "expected": 3
      },
      {
        "args": [
          "",
          "a"
        ],
        "expected": 0
      }
    ],
    "solution": {
      "javascript": "function numDistinct(s, t) {\n  const dp = new Array(t.length + 1).fill(0);\n  dp[0] = 1;\n  for (const ch of s) {\n    for (let j = t.length; j >= 1; j--) {\n      if (t[j - 1] === ch) dp[j] += dp[j - 1];\n    }\n  }\n  return dp[t.length];\n}",
      "python": "def numDistinct(s, t):\n    dp = [0] * (len(t) + 1)\n    dp[0] = 1\n    for ch in s:\n        for j in range(len(t), 0, -1):\n            if t[j - 1] == ch:\n                dp[j] += dp[j - 1]\n    return dp[len(t)]"
    }
  },
  {
    "id": "meeting-rooms-ii",
    "title": "Meeting Rooms II",
    "difficulty": "Medium",
    "category": "Greedy",
    "description": "Diberikan daftar rapat [mulai, selesai]. Hitung jumlah ruang rapat minimum agar semua rapat bisa berjalan. Rapat yang berakhir tepat saat rapat lain dimulai tidak bentrok.",
    "input": "Array of [start, end]",
    "output": "Jumlah ruang minimum",
    "constraints": [
      "0 <= jumlah rapat <= 10^4"
    ],
    "hint": "Urutkan waktu mulai dan waktu selesai secara terpisah, lalu telusuri dengan dua pointer.",
    "time": "O(n log n)",
    "space": "O(n)",
    "fn": "minMeetingRooms",
    "params": [
      "intervals"
    ],
    "tests": [
      {
        "args": [
          [
            [
              0,
              30
            ],
            [
              5,
              10
            ],
            [
              15,
              20
            ]
          ]
        ],
        "expected": 2
      },
      {
        "args": [
          [
            [
              7,
              10
            ],
            [
              2,
              4
            ]
          ]
        ],
        "expected": 1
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
            [
              1,
              5
            ],
            [
              2,
              6
            ],
            [
              3,
              7
            ],
            [
              4,
              8
            ]
          ]
        ],
        "expected": 4
      },
      {
        "args": [
          [
            [
              1,
              2
            ],
            [
              2,
              3
            ],
            [
              3,
              4
            ]
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            [
              9,
              10
            ],
            [
              4,
              9
            ],
            [
              4,
              17
            ]
          ]
        ],
        "expected": 2
      }
    ],
    "solution": {
      "javascript": "function minMeetingRooms(intervals) {\n  const starts = intervals.map(i => i[0]).sort((a, b) => a - b);\n  const ends = intervals.map(i => i[1]).sort((a, b) => a - b);\n  let rooms = 0, e = 0;\n  for (let i = 0; i < starts.length; i++) {\n    if (starts[i] < ends[e]) rooms++; else e++;\n  }\n  return rooms;\n}",
      "python": "def minMeetingRooms(intervals):\n    starts = sorted(i[0] for i in intervals)\n    ends = sorted(i[1] for i in intervals)\n    rooms = e = 0\n    for s in starts:\n        if s < ends[e]:\n            rooms += 1\n        else:\n            e += 1\n    return rooms"
    }
  },
  {
    "id": "insert-interval",
    "title": "Insert Interval",
    "difficulty": "Medium",
    "category": "Array",
    "description": "intervals berisi interval yang tidak tumpang tindih dan terurut berdasarkan awal. Sisipkan newInterval, gabungkan bila perlu, dan kembalikan daftar yang tetap terurut dan tidak tumpang tindih.",
    "input": "Array intervals dan newInterval",
    "output": "Array interval hasil",
    "constraints": [
      "0 <= jumlah interval <= 10^4"
    ],
    "hint": "Tiga fase: salin interval yang berakhir sebelum new, gabungkan yang tumpang tindih, lalu salin sisanya.",
    "time": "O(n)",
    "space": "O(n)",
    "fn": "insertInterval",
    "params": [
      "intervals",
      "newInterval"
    ],
    "tests": [
      {
        "args": [
          [
            [
              1,
              3
            ],
            [
              6,
              9
            ]
          ],
          [
            2,
            5
          ]
        ],
        "expected": [
          [
            1,
            5
          ],
          [
            6,
            9
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              2
            ],
            [
              3,
              5
            ],
            [
              6,
              7
            ],
            [
              8,
              10
            ],
            [
              12,
              16
            ]
          ],
          [
            4,
            8
          ]
        ],
        "expected": [
          [
            1,
            2
          ],
          [
            3,
            10
          ],
          [
            12,
            16
          ]
        ]
      },
      {
        "args": [
          [],
          [
            5,
            7
          ]
        ],
        "expected": [
          [
            5,
            7
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              5
            ]
          ],
          [
            2,
            3
          ]
        ],
        "expected": [
          [
            1,
            5
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              5
            ]
          ],
          [
            6,
            8
          ]
        ],
        "expected": [
          [
            1,
            5
          ],
          [
            6,
            8
          ]
        ]
      },
      {
        "args": [
          [
            [
              3,
              5
            ]
          ],
          [
            1,
            2
          ]
        ],
        "expected": [
          [
            1,
            2
          ],
          [
            3,
            5
          ]
        ]
      }
    ],
    "solution": {
      "javascript": "function insertInterval(intervals, newInterval) {\n  const res = [];\n  let [start, end] = newInterval;\n  let i = 0;\n  while (i < intervals.length && intervals[i][1] < start) res.push(intervals[i++]);\n  while (i < intervals.length && intervals[i][0] <= end) {\n    start = Math.min(start, intervals[i][0]);\n    end = Math.max(end, intervals[i][1]);\n    i++;\n  }\n  res.push([start, end]);\n  while (i < intervals.length) res.push(intervals[i++]);\n  return res;\n}",
      "python": "def insertInterval(intervals, newInterval):\n    res = []\n    start, end = newInterval\n    i = 0\n    while i < len(intervals) and intervals[i][1] < start:\n        res.append(intervals[i])\n        i += 1\n    while i < len(intervals) and intervals[i][0] <= end:\n        start = min(start, intervals[i][0])\n        end = max(end, intervals[i][1])\n        i += 1\n    res.append([start, end])\n    res.extend(intervals[i:])\n    return res"
    }
  },
  {
    "id": "implement-trie",
    "title": "Implement Trie (Prefix Tree)",
    "difficulty": "Medium",
    "category": "Design",
    "description": "Rancang trie yang mendukung insert(kata), search(kata) (kata utuh ada atau tidak), dan startsWith(awalan). Fungsi menerima daftar operasi [\"insert\", kata], [\"search\", kata], [\"startsWith\", awalan] dan mengembalikan hasil tiap operasi (null untuk insert).",
    "input": "Array operasi",
    "output": "Array hasil per operasi",
    "constraints": [
      "Kata dan awalan huruf kecil"
    ],
    "hint": "Tiap node menyimpan anak per huruf dan penanda akhir kata.",
    "time": "O(panjang kata) per operasi",
    "space": "O(total huruf)",
    "fn": "trieOps",
    "params": [
      "ops"
    ],
    "tests": [
      {
        "args": [
          [
            [
              "insert",
              "apple"
            ],
            [
              "search",
              "apple"
            ],
            [
              "search",
              "app"
            ],
            [
              "startsWith",
              "app"
            ],
            [
              "insert",
              "app"
            ],
            [
              "search",
              "app"
            ]
          ]
        ],
        "expected": [
          null,
          true,
          false,
          true,
          null,
          true
        ]
      },
      {
        "args": [
          [
            [
              "search",
              "a"
            ]
          ]
        ],
        "expected": [
          false
        ]
      },
      {
        "args": [
          [
            [
              "insert",
              "dog"
            ],
            [
              "insert",
              "door"
            ],
            [
              "startsWith",
              "do"
            ],
            [
              "startsWith",
              "dot"
            ],
            [
              "search",
              "do"
            ]
          ]
        ],
        "expected": [
          null,
          null,
          true,
          false,
          false
        ]
      },
      {
        "args": [
          []
        ],
        "expected": []
      }
    ],
    "solution": {
      "javascript": "function trieOps(ops) {\n  const root = { children: {}, end: false };\n  const walk = (word) => {\n    let node = root;\n    for (const ch of word) {\n      node = node.children[ch];\n      if (!node) return null;\n    }\n    return node;\n  };\n  const out = [];\n  for (const [op, word] of ops) {\n    if (op === 'insert') {\n      let node = root;\n      for (const ch of word) node = node.children[ch] ??= { children: {}, end: false };\n      node.end = true;\n      out.push(null);\n    } else if (op === 'search') {\n      const node = walk(word);\n      out.push(node !== null && node.end);\n    } else out.push(walk(word) !== null);\n  }\n  return out;\n}",
      "python": "def trieOps(ops):\n    root = {'children': {}, 'end': False}\n\n    def walk(word):\n        node = root\n        for ch in word:\n            node = node['children'].get(ch)\n            if node is None:\n                return None\n        return node\n\n    out = []\n    for op, word in ops:\n        if op == 'insert':\n            node = root\n            for ch in word:\n                node = node['children'].setdefault(ch, {'children': {}, 'end': False})\n            node['end'] = True\n            out.append(None)\n        elif op == 'search':\n            node = walk(word)\n            out.append(node is not None and node['end'])\n        else:\n            out.append(walk(word) is not None)\n    return out"
    }
  },
  {
    "id": "valid-sudoku",
    "title": "Valid Sudoku",
    "difficulty": "Medium",
    "category": "Matrix",
    "description": "Papan Sudoku 9 x 9 diberikan sebagai array 9 string (angka 1-9 atau \".\" untuk kosong). Periksa apakah angka yang sudah terisi valid: tidak ada duplikat di tiap baris, kolom, dan kotak 3 x 3. Tidak perlu memeriksa apakah papan bisa diselesaikan.",
    "input": "Array 9 string board",
    "output": "Boolean",
    "constraints": [
      "Tepat 9 string, masing-masing 9 karakter"
    ],
    "hint": "Gunakan set untuk tiap baris, kolom, dan kotak. Indeks kotak = (r div 3) * 3 + (c div 3).",
    "time": "O(81)",
    "space": "O(81)",
    "fn": "isValidSudoku",
    "params": [
      "board"
    ],
    "tests": [
      {
        "args": [
          [
            "53..7....",
            "6..195...",
            ".98....6.",
            "8...6...3",
            "4..8.3..1",
            "7...2...6",
            ".6....28.",
            "...419..5",
            "....8..79"
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            "83..7....",
            "6..195...",
            ".98....6.",
            "8...6...3",
            "4..8.3..1",
            "7...2...6",
            ".6....28.",
            "...419..5",
            "....8..79"
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            "55..7....",
            "6..195...",
            ".98....6.",
            "8...6...3",
            "4..8.3..1",
            "7...2...6",
            ".6....28.",
            "...419..5",
            "....8..79"
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ]
        ],
        "expected": true
      },
      {
        "args": [
          [
            "5........",
            ".........",
            ".........",
            "5........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ]
        ],
        "expected": false
      },
      {
        "args": [
          [
            "5........",
            ".5.......",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ]
        ],
        "expected": false
      }
    ],
    "solution": {
      "javascript": "function isValidSudoku(board) {\n  const rows = Array.from({ length: 9 }, () => new Set());\n  const cols = Array.from({ length: 9 }, () => new Set());\n  const boxes = Array.from({ length: 9 }, () => new Set());\n  for (let r = 0; r < 9; r++) {\n    for (let c = 0; c < 9; c++) {\n      const v = board[r][c];\n      if (v === '.') continue;\n      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);\n      if (rows[r].has(v) || cols[c].has(v) || boxes[b].has(v)) return false;\n      rows[r].add(v); cols[c].add(v); boxes[b].add(v);\n    }\n  }\n  return true;\n}",
      "python": "def isValidSudoku(board):\n    rows = [set() for _ in range(9)]\n    cols = [set() for _ in range(9)]\n    boxes = [set() for _ in range(9)]\n    for r in range(9):\n        for c in range(9):\n            v = board[r][c]\n            if v == '.':\n                continue\n            b = (r // 3) * 3 + c // 3\n            if v in rows[r] or v in cols[c] or v in boxes[b]:\n                return False\n            rows[r].add(v)\n            cols[c].add(v)\n            boxes[b].add(v)\n    return True"
    }
  },
  {
    "id": "partition-labels",
    "title": "Partition Labels",
    "difficulty": "Medium",
    "category": "Greedy",
    "description": "Bagi string s menjadi sebanyak mungkin bagian sehingga setiap huruf hanya muncul di satu bagian. Kembalikan ukuran tiap bagian secara berurutan.",
    "input": "String s",
    "output": "Array ukuran bagian",
    "constraints": [
      "0 <= panjang <= 500",
      "Huruf kecil a-z"
    ],
    "hint": "Catat indeks kemunculan terakhir tiap huruf, lalu perluas batas bagian saat berjalan.",
    "time": "O(n)",
    "space": "O(26)",
    "fn": "partitionLabels",
    "params": [
      "s"
    ],
    "tests": [
      {
        "args": [
          "ababcbacadefegdehijhklij"
        ],
        "expected": [
          9,
          7,
          8
        ]
      },
      {
        "args": [
          "eccbbbbdec"
        ],
        "expected": [
          10
        ]
      },
      {
        "args": [
          "a"
        ],
        "expected": [
          1
        ]
      },
      {
        "args": [
          "abc"
        ],
        "expected": [
          1,
          1,
          1
        ]
      },
      {
        "args": [
          "aabbcc"
        ],
        "expected": [
          2,
          2,
          2
        ]
      },
      {
        "args": [
          ""
        ],
        "expected": []
      },
      {
        "args": [
          "abcabc"
        ],
        "expected": [
          6
        ]
      }
    ],
    "solution": {
      "javascript": "function partitionLabels(s) {\n  const last = {};\n  for (let i = 0; i < s.length; i++) last[s[i]] = i;\n  const sizes = [];\n  let start = 0, end = 0;\n  for (let i = 0; i < s.length; i++) {\n    end = Math.max(end, last[s[i]]);\n    if (i === end) { sizes.push(end - start + 1); start = i + 1; }\n  }\n  return sizes;\n}",
      "python": "def partitionLabels(s):\n    last = {ch: i for i, ch in enumerate(s)}\n    sizes = []\n    start = end = 0\n    for i, ch in enumerate(s):\n        end = max(end, last[ch])\n        if i == end:\n            sizes.append(end - start + 1)\n            start = i + 1\n    return sizes"
    }
  },
  {
    "id": "task-scheduler",
    "title": "Task Scheduler",
    "difficulty": "Medium",
    "category": "Greedy",
    "description": "tasks adalah string huruf kapital (tiap huruf = satu jenis tugas, tiap tugas butuh 1 satuan waktu). Dua tugas dengan jenis sama harus berjarak minimal n satuan waktu. CPU boleh menganggur. Hitung total waktu minimum untuk menyelesaikan semua tugas.",
    "input": "String tasks dan bilangan n",
    "output": "Waktu minimum",
    "constraints": [
      "1 <= panjang <= 10^4",
      "0 <= n <= 100"
    ],
    "hint": "Fokus pada tugas yang paling sering muncul: (maxFreq - 1) * (n + 1) + jumlah tugas dengan frekuensi maksimum. Hasilnya tidak boleh lebih kecil dari jumlah tugas.",
    "time": "O(n)",
    "space": "O(26)",
    "fn": "leastInterval",
    "params": [
      "tasks",
      "n"
    ],
    "tests": [
      {
        "args": [
          "AAABBB",
          2
        ],
        "expected": 8
      },
      {
        "args": [
          "AAABBB",
          0
        ],
        "expected": 6
      },
      {
        "args": [
          "AAAAAABCDEFG",
          2
        ],
        "expected": 16
      },
      {
        "args": [
          "A",
          5
        ],
        "expected": 1
      },
      {
        "args": [
          "AABBCC",
          1
        ],
        "expected": 6
      },
      {
        "args": [
          "AAABBBCC",
          2
        ],
        "expected": 8
      }
    ],
    "solution": {
      "javascript": "function leastInterval(tasks, n) {\n  const count = {};\n  for (const t of tasks) count[t] = (count[t] || 0) + 1;\n  const freqs = Object.values(count);\n  const maxFreq = Math.max(...freqs);\n  const maxCount = freqs.filter(f => f === maxFreq).length;\n  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);\n}",
      "python": "def leastInterval(tasks, n):\n    count = {}\n    for t in tasks:\n        count[t] = count.get(t, 0) + 1\n    freqs = list(count.values())\n    max_freq = max(freqs)\n    max_count = sum(1 for f in freqs if f == max_freq)\n    return max(len(tasks), (max_freq - 1) * (n + 1) + max_count)"
    }
  },
  {
    "id": "largest-number",
    "title": "Largest Number",
    "difficulty": "Medium",
    "category": "Greedy",
    "description": "Susun daftar bilangan non-negatif sehingga gabungannya membentuk angka terbesar, dan kembalikan sebagai string (angka bisa sangat besar). Jika hasilnya semua nol, kembalikan \"0\".",
    "input": "Array nums",
    "output": "String angka terbesar",
    "constraints": [
      "1 <= panjang <= 100"
    ],
    "hint": "Urutkan dengan pembanding khusus: a sebelum b bila string (a + b) lebih besar dari (b + a).",
    "time": "O(n log n)",
    "space": "O(n)",
    "fn": "largestNumber",
    "params": [
      "nums"
    ],
    "tests": [
      {
        "args": [
          [
            10,
            2
          ]
        ],
        "expected": "210"
      },
      {
        "args": [
          [
            3,
            30,
            34,
            5,
            9
          ]
        ],
        "expected": "9534330"
      },
      {
        "args": [
          [
            0,
            0
          ]
        ],
        "expected": "0"
      },
      {
        "args": [
          [
            1
          ]
        ],
        "expected": "1"
      },
      {
        "args": [
          [
            34323,
            3432
          ]
        ],
        "expected": "343234323"
      },
      {
        "args": [
          [
            824,
            938,
            1399,
            5607,
            6973,
            5703,
            9609,
            4398,
            8247
          ]
        ],
        "expected": "9609938824824769735703560743981399"
      }
    ],
    "solution": {
      "javascript": "function largestNumber(nums) {\n  const strs = nums.map(String).sort((a, b) => (b + a > a + b ? 1 : b + a < a + b ? -1 : 0));\n  return strs[0] === '0' ? '0' : strs.join('');\n}",
      "python": "from functools import cmp_to_key\n\ndef largestNumber(nums):\n    strs = [str(n) for n in nums]\n    strs.sort(key=cmp_to_key(lambda a, b: 1 if b + a > a + b else -1 if b + a < a + b else 0))\n    return '0' if strs[0] == '0' else ''.join(strs)"
    }
  }
]
