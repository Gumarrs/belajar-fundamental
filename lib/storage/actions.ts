import { db, type Activity } from './db'
import { dateKey } from '../utils/date'
import type { Language } from '../../types'

export async function logActivity(type: Activity['type'], label: string) {
  const now = Date.now()
  await db.activity.add({ type, label, date: dateKey(now), createdAt: now })
}

export async function toggleLesson(lessonId: string, courseId: string, title: string) {
  if (await db.lessonProgress.get(lessonId)) return db.lessonProgress.delete(lessonId)
  await db.lessonProgress.put({ lessonId, courseId, completedAt: Date.now() })
  await logActivity('lesson', `Menyelesaikan materi: ${title}`)
}

export async function toggleBookmark(lessonId: string, courseId: string) {
  if (await db.bookmarks.get(lessonId)) return db.bookmarks.delete(lessonId)
  await db.bookmarks.put({ lessonId, courseId, createdAt: Date.now() })
}

const HISTORY_LIMIT = 100

export async function saveCode(language: Language, code: string, ok: boolean) {
  await db.codeHistory.add({ language, code, ok, createdAt: Date.now() })
  const extra = (await db.codeHistory.count()) - HISTORY_LIMIT
  if (extra > 0) {
    const old = await db.codeHistory.orderBy('createdAt').limit(extra).primaryKeys()
    await db.codeHistory.bulkDelete(old)
  }
  await logActivity('code', `Menjalankan kode ${language}`)
}

export async function setSetting(key: string, value: unknown) {
  await db.settings.put({ key, value })
}
