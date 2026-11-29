import { db } from '~~/lib/storage/db'
import { courses, courseLessons, totalLessons } from '~~/data/roadmap'

export function useProgress() {
  const done = useLive(() => db.lessonProgress.toArray(), [])
  const attempts = useLive(() => db.attempts.toArray(), [])

  const completed = computed(() => new Set(done.value.map(d => d.lessonId)))
  const solved = computed(() => new Set(attempts.value.filter(a => a.verdict === 'Accepted').map(a => a.challengeId)))

  function courseProgress(courseId: string) {
    const course = courses.find(c => c.id === courseId)
    const lessons = course ? courseLessons(course) : []
    const count = lessons.filter(l => completed.value.has(l.id)).length
    return { done: count, total: lessons.length, percent: lessons.length ? Math.round((count / lessons.length) * 100) : 0 }
  }

  const overall = computed(() => {
    const count = courses.flatMap(courseLessons).filter(l => completed.value.has(l.id)).length
    return { done: count, total: totalLessons, percent: totalLessons ? Math.round((count / totalLessons) * 100) : 0 }
  })

  return { done, attempts, completed, solved, courseProgress, overall }
}
