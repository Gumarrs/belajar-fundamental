import { courses } from './curriculum'
import { lessonMap } from '../lessons'
import type { Course } from '../../types'

export { courses }

/** Materi yang sudah ditulis dalam satu course, sesuai urutan roadmap. */
export function courseLessons(course: Course) {
  return course.modules.flatMap(m => m.topics).flatMap(t => lessonMap.get(`${course.id}/${t.id}`) ?? [])
}

export const allLessonsInOrder = courses.flatMap(c => courseLessons(c))
export const totalLessons = allLessonsInOrder.length
