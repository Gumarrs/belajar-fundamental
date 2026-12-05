export type Language = 'python' | 'javascript' | 'sql'
export type Difficulty = 'Beginner' | 'Easy' | 'Medium' | 'Hard'

export interface CodeSample { lang: string; code: string }
export interface QuizQuestion { question: string; options: string[]; answer: number; explanation: string }

export interface Lesson {
  id: string
  title: string
  definition: string
  explanation: string
  syntax: CodeSample[]
  example: CodeSample[]
  practical: CodeSample[]
  mistakes: string[]
  exercise: string
  solution: CodeSample[]
  quiz: QuizQuestion[]
  summary: string
}

export interface Topic { id: string; title: string }
export interface Module { title: string; topics: Topic[] }
export interface Course {
  id: string
  title: string
  description: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  icon: string
  /** Kategori pembelajaran (pengelompokan di halaman roadmap). Default: 'Programming & Engineering'. */
  category?: string
  modules: Module[]
}

export interface TestCase { args: unknown[]; expected: unknown }

export interface Challenge {
  id: string
  title: string
  difficulty: Difficulty
  category: string
  description: string
  input: string
  output: string
  constraints: string[]
  hint: string
  time: string
  space: string
  fn: string
  params: string[]
  tests: TestCase[]
  solution: { javascript: string; python: string }
  /** Hanya untuk soal debugging: kode awal berisi bug. */
  starter?: { javascript: string; python: string }
}

export interface SqlChallenge {
  id: string
  title: string
  difficulty: Difficulty
  description: string
  hint: string
  solution: string
  ordered: boolean
}

/** Soal teori pilihan ganda. `code` opsional untuk soal "apa output kode ini?". */
export interface TheoryQuestion {
  id: string
  topic: string
  difficulty: Difficulty
  question: string
  options: string[]
  answer: number
  explanation: string
  code?: string
  lang?: 'javascript' | 'python'
}

export interface SqlResult { columns: string[]; values: unknown[][] }
export interface TableInfo { name: string; rows: number; columns: { name: string; type: string; pk: boolean }[] }

export interface RunResult { stdout: string; error: string | null; durationMs: number }
export interface CaseResult { ok: boolean; value?: unknown; error?: string; stdout: string }
export type Verdict = 'Accepted' | 'Wrong Answer' | 'Runtime Error'

export interface Flashcard { id: string; deck: string; front: string; back: string }
