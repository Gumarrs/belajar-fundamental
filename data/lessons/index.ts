import { parseLessons } from './parse'
import type { Lesson } from '../../types'

const files = import.meta.glob<string>('../../content/*/*.txt', { query: '?raw', import: 'default', eager: true })

export const lessons: Lesson[] = Object.entries(files).flatMap(([path, source]) => {
  const courseId = path.split('/').at(-2)!
  return parseLessons(courseId, source)
})

export const lessonMap = new Map(lessons.map(l => [l.id, l]))
