// Test logika murni (tanpa browser). Jalankan: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { sortFrames, sortInfo, type SortName } from '../lib/algorithms/sorting'
import { buildHeap, heapPop, insertAt, linearSearch, removeAt } from '../lib/algorithms/structures'
import { bstInsert, bstLayout, bstPath, bstRemove, type BstNode } from '../lib/algorithms/bst'
import { traverse } from '../lib/algorithms/graph'
import { deepEqual } from '../lib/utils/compare'
import { dateKey, streak } from '../lib/utils/date'
import { nextReview, intervals } from '../lib/utils/leitner'
import { slugify } from '../lib/utils/slug'
import { parseLessons } from '../data/lessons/parse'
import { courses } from '../data/roadmap/curriculum'
import { challenges } from '../data/challenges/coding'
import { sqlChallenges } from '../data/challenges/sql'
import { theoryQuestions } from '../data/challenges/theory'
import { flashcards } from '../data/flashcards'

const unique = (xs: string[]) => new Set(xs).size === xs.length
const random = (n: number) => Array.from({ length: n }, () => Math.floor(Math.random() * 20))
const numeric = (a: number, b: number) => a - b

test('semua sorting menghasilkan data terurut', () => {
  for (const name of Object.keys(sortInfo) as SortName[]) {
    for (let run = 0; run < 100; run++) {
      const input = random(run % 15)
      const copy = [...input]
      const last = sortFrames(name, input).at(-1)!
      assert.deepEqual(last.values, [...input].sort(numeric), name)
      assert.equal(last.done.length, input.length)
      assert.deepEqual(input, copy, 'input tidak boleh berubah')
    }
  }
})

test('operasi linear dan heap', () => {
  assert.deepEqual(insertAt([1, 3], 1, 2).at(-1)!.values, [1, 2, 3])
  assert.deepEqual(insertAt([1], 99, 2).at(-1)!.values, [1, 2])
  assert.deepEqual(removeAt([1, 2, 3], 1).at(-1)!.values, [1, 3])
  assert.deepEqual(removeAt([1], 5).at(-1)!.values, [1])
  assert.deepEqual(linearSearch([4, 5], 5).at(-1)!.done, [1])
  const input = random(15)
  let heap = buildHeap(input)
  const out: number[] = []
  while (heap.length) {
    out.push(heap[0]!)
    heap = heapPop(heap).at(-1)!.values
  }
  assert.deepEqual(out, [...input].sort(numeric))
})

test('BST insert, search, remove', () => {
  let tree = [50, 30, 70, 20, 40, 60, 80].reduce<BstNode | undefined>(bstInsert, undefined)
  assert.deepEqual(bstPath(tree, 60), [50, 70, 60])
  for (const v of [20, 30, 50]) tree = bstRemove(tree, v)
  assert.deepEqual(bstLayout(tree).map(n => n.value), [40, 60, 70, 80])
})

test('BFS dan DFS', () => {
  const graph = { 0: [1, 2], 1: [0, 3], 2: [0], 3: [1] }
  assert.deepEqual(traverse(graph, 0, 'bfs'), [0, 1, 2, 3])
  assert.deepEqual(traverse(graph, 0, 'dfs'), [0, 1, 3, 2])
  assert.deepEqual(traverse(graph, 9, 'bfs'), [])
})

test('utilitas: perbandingan, streak, Leitner, slug', () => {
  assert.ok(deepEqual({ a: [1], b: 2 }, { b: 2, a: [1] }))
  assert.ok(!deepEqual([1, 2], [2, 1]))
  assert.ok(!deepEqual([], {}))
  const now = new Date(2026, 0, 10, 12).getTime()
  const day = 86_400_000
  assert.equal(streak(new Set([dateKey(now - day), dateKey(now - 2 * day)]), now), 2)
  assert.equal(streak(new Set([dateKey(now - 3 * day)]), now), 0)
  assert.equal(nextReview(1, true, 0).due, intervals[2]! * day)
  assert.equal(nextReview(4, false, 0).box, 0)
  assert.notEqual(slugify('O(n)'), slugify('O(n!)'))
})

test('materi lengkap dan cocok dengan roadmap', () => {
  const root = join(import.meta.dirname, '../content')
  const lessons = readdirSync(root).flatMap(c => parseLessons(c, readFileSync(join(root, c, 'lessons.txt'), 'utf8')))
  const topics = courses.flatMap(c => c.modules.flatMap(m => m.topics.map(t => `${c.id}/${t.id}`)))
  assert.ok(unique(topics), 'id topik ganda')
  assert.ok(unique(lessons.map(l => l.id)), 'id materi ganda')
  for (const l of lessons) {
    assert.ok(topics.includes(l.id), `materi tanpa topik: ${l.id}`)
    for (const k of ['definition', 'explanation', 'exercise', 'summary'] as const) assert.ok(l[k], `${l.id}: ${k}`)
    for (const k of ['syntax', 'example', 'practical', 'solution', 'mistakes', 'quiz'] as const) assert.ok(l[k].length, `${l.id}: ${k}`)
    for (const q of l.quiz) assert.ok(q.options.length > 1 && q.explanation, `${l.id}: quiz`)
  }
})

test('solusi JavaScript setiap soal lolos test case', () => {
  assert.ok(challenges.length >= 20)
  assert.ok(unique([...challenges, ...sqlChallenges].map(c => c.id)))
  for (const c of challenges) {
    const solve = new Function(`${c.solution.javascript}\nreturn ${c.fn}`)()
    for (const t of c.tests) assert.ok(deepEqual(solve(...structuredClone(t.args)), t.expected), c.id)
  }
  assert.ok(unique(flashcards.map(f => f.id)))
})

test('useSettings diimpor eksplisit dan composable-nya hanya mengekspor fungsi', () => {
  const app = join(import.meta.dirname, '../app')
  const files = readdirSync(app, { recursive: true, encoding: 'utf8' }).filter(f => f.endsWith('.vue'))
  for (const f of files) {
    const source = readFileSync(join(app, f), 'utf8')
    if (source.includes('useSettings()')) assert.match(source, /import \{ useSettings \} from '~\/composables\/useSettings'/, f)
  }
  const composable = readFileSync(join(app, 'composables/useSettings.ts'), 'utf8')
  assert.deepEqual(composable.match(/^export .*/gm), ['export function useSettings() {'])
})

test('bank soal teori valid dan id tidak bentrok dengan soal coding/SQL', () => {
  assert.ok(theoryQuestions.length >= 100)
  assert.ok(unique([...challenges, ...sqlChallenges, ...theoryQuestions].map(q => q.id)))
  for (const q of theoryQuestions) {
    assert.equal(q.options.length, 4, q.id)
    assert.equal(new Set(q.options).size, 4, `${q.id}: opsi ganda`)
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, q.id)
    assert.ok(q.explanation.length > 10, q.id)
  }
})

test('soal debugging: kode awal gagal, solusi lolos (JavaScript)', () => {
  const debugging = challenges.filter(c => c.category === 'Debugging' && c.starter)
  assert.ok(debugging.length >= 5)
  for (const c of debugging) {
    const run = (src: string) => new Function(`${src}\nreturn ${c.fn}`)() as (...a: unknown[]) => unknown
    const starter = run(c.starter!.javascript)
    const fails = c.tests.filter((t) => {
      try { return !deepEqual(starter(...structuredClone(t.args)), t.expected) } catch { return true }
    })
    assert.ok(fails.length > 0, `${c.id}: kode awal seharusnya gagal`)
  }
})

test('soal SQL baru memakai tabel yang ada di sample database', () => {
  const seed = readFileSync(join(import.meta.dirname, '../data/sample-db.ts'), 'utf8')
  for (const t of ['categories', 'projects', 'assignments', 'logins', 'reviews', 'daily_revenue', 'salary_history']) {
    assert.match(seed, new RegExp(`CREATE TABLE ${t} `), t)
  }
  assert.ok(sqlChallenges.length >= 30)
})

