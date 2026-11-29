import type { CodeSample, Lesson, QuizQuestion } from '../../types'

/**
 * Parser format materi (lihat README, bagian "Menambah materi").
 * "=== slug | Judul" memulai materi, ":: bagian" memulai bagian.
 */
export function parseLessons(courseId: string, source: string): Lesson[] {
  return source
    .split(/^=== /m)
    .slice(1)
    .map((chunk) => {
      const [head = '', ...parts] = chunk.split(/^:: /m)
      const [slug = '', title = ''] = head.trim().split(' | ')
      const sections = new Map(
        parts.map((p) => {
          const nl = p.indexOf('\n')
          return [p.slice(0, nl).trim(), p.slice(nl + 1).trim()] as const
        })
      )
      const text = (k: string) => sections.get(k) ?? ''
      return {
        id: `${courseId}/${slug}`,
        title,
        definition: text('definition'),
        explanation: text('explanation'),
        syntax: parseCode(text('syntax')),
        example: parseCode(text('example')),
        practical: parseCode(text('practical')),
        mistakes: text('mistakes').split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2)),
        exercise: text('exercise'),
        solution: parseCode(text('solution')),
        quiz: parseQuiz(text('quiz')),
        summary: text('summary')
      }
    })
}

function parseCode(text: string): CodeSample[] {
  return [...text.matchAll(/```(\w+)\n([\s\S]*?)```/g)].map(m => ({ lang: m[1]!, code: m[2]!.trimEnd() }))
}

function parseQuiz(text: string): QuizQuestion[] {
  const out: QuizQuestion[] = []
  for (const line of text.split('\n')) {
    const mark = line.slice(0, 2)
    const body = line.slice(2).trim()
    if (mark === '? ') out.push({ question: body, options: [], answer: 0, explanation: '' })
    const q = out.at(-1)
    if (!q) continue
    if (mark === '- ') q.options.push(body)
    if (mark === '* ') { q.answer = q.options.length; q.options.push(body) }
    if (mark === '> ') q.explanation = body
  }
  return out
}
