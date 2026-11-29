import Dexie, { type Table } from 'dexie'
import type { Language, Verdict } from '../../types'

export interface Setting { key: string; value: unknown }
export interface LessonProgress { lessonId: string; courseId: string; completedAt: number }
export interface Bookmark { lessonId: string; courseId: string; createdAt: number }
export interface Attempt { id?: number; challengeId: string; language: Language; verdict: Verdict; passed: number; total: number; code: string; createdAt: number }
export interface CodeEntry { id?: number; language: Language; code: string; ok: boolean; createdAt: number }
export interface QuizResult { id?: number; lessonId: string; score: number; total: number; createdAt: number }
export interface FlashReview { cardId: string; box: number; due: number; reviews: number }
export interface Mistake { id?: number; title: string; problem: string; fix: string; tag: string; resolved: boolean; createdAt: number }
export interface Activity { id?: number; type: 'lesson' | 'challenge' | 'quiz' | 'code' | 'flashcard' | 'interview'; label: string; date: string; createdAt: number }
export interface Interview { id?: number; solved: number; total: number; durationSec: number; notes: string; createdAt: number }

class CodePathDB extends Dexie {
  settings!: Table<Setting, string>
  lessonProgress!: Table<LessonProgress, string>
  bookmarks!: Table<Bookmark, string>
  attempts!: Table<Attempt, number>
  codeHistory!: Table<CodeEntry, number>
  quizResults!: Table<QuizResult, number>
  flashReviews!: Table<FlashReview, string>
  mistakes!: Table<Mistake, number>
  activity!: Table<Activity, number>
  interviews!: Table<Interview, number>

  constructor() {
    super('codepath-academy')
    // Naikkan nomor versi jika skema berubah.
    this.version(1).stores({
      settings: 'key',
      lessonProgress: 'lessonId, courseId, completedAt',
      bookmarks: 'lessonId, createdAt',
      attempts: '++id, challengeId, createdAt',
      codeHistory: '++id, createdAt',
      quizResults: '++id, lessonId, createdAt',
      flashReviews: 'cardId, due',
      mistakes: '++id, createdAt',
      activity: '++id, date, createdAt',
      interviews: '++id, createdAt'
    })
  }
}

export const db = new CodePathDB()
