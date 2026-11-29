<script setup lang="ts">
import { useSettings } from '~/composables/useSettings'
import { db } from '~~/lib/storage/db'
import { courses, courseLessons, allLessonsInOrder } from '~~/data/roadmap'
import { challenges, dailyChallenge } from '~~/data/challenges'
import { formatDateTime, dateKey } from '~~/lib/utils/date'

const settings = useSettings()
const { done, completed, solved, overall, courseProgress } = useProgress()
const recent = useLive(() => db.activity.orderBy('createdAt').reverse().limit(8).toArray(), [])

const hour = new Date().getHours()
const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 19 ? 'Selamat sore' : 'Selamat malam'
const daily = dailyChallenge()
const attempts = useLive(() => db.attempts.where('challengeId').equals(daily.id).toArray(), [])
const dailyDone = computed(() => attempts.value.some(a => a.verdict === 'Accepted' && dateKey(a.createdAt) === dateKey()))

// Course aktif = course dari materi yang terakhir diselesaikan.
const current = computed(() => {
  const last = [...done.value].sort((a, b) => b.completedAt - a.completedAt)[0]
  return courses.find(c => c.id === last?.courseId) ?? courses[0]!
})
const nextLesson = computed(() =>
  courseLessons(current.value).find(l => !completed.value.has(l.id))
  ?? allLessonsInOrder.find(l => !completed.value.has(l.id)))
</script>

<template>
  <div class="space-y-5">
    <PageHeader :title="`${greeting}, ${settings.name}`" description="Lanjutkan sedikit demi sedikit. Konsistensi lebih penting daripada maraton." />

    <div class="grid gap-4 sm:grid-cols-3">
      <StatCard label="Learning progress" :value="`${overall.percent}%`" :hint="`dari ${overall.total} materi`" icon="i-lucide-trending-up" />
      <StatCard label="Lessons completed" :value="overall.done" icon="i-lucide-book-check" />
      <StatCard label="Problems solved" :value="solved.size" :hint="`${challenges.length} soal coding + SQL`" icon="i-lucide-circle-check" />
    </div>

    <div class="grid gap-4 lg:grid-cols-3">
      <section class="card lg:col-span-2">
        <p class="label">Continue learning</p>
        <h2 class="mt-1 text-lg font-bold">{{ current.title }}</h2>
        <div class="mt-3 flex items-center gap-3">
          <ProgressBar class="flex-1" :percent="courseProgress(current.id).percent" />
          <span class="text-sm text-muted">{{ courseProgress(current.id).done }}/{{ courseProgress(current.id).total }}</span>
        </div>
        <div v-if="nextLesson" class="mt-4">
          <p class="text-sm text-muted">Berikutnya: <b class="text-ink">{{ nextLesson.title }}</b></p>
          <p class="mt-1 text-sm text-muted">{{ nextLesson.definition }}</p>
          <NuxtLink :to="`/learn/${nextLesson.id}`" class="btn-primary mt-3">Lanjut belajar <UIcon name="i-lucide-arrow-right" class="size-4" /></NuxtLink>
        </div>
        <p v-else class="mt-4 text-sm text-ok">Semua materi yang tersedia sudah selesai.</p>
      </section>

      <section class="card">
        <p class="label">Daily challenge</p>
        <h2 class="mt-1 text-lg font-bold">{{ daily.title }}</h2>
        <div class="mt-2 flex gap-2"><DifficultyBadge :level="daily.difficulty" /><span class="badge">{{ daily.category }}</span></div>
        <p class="mt-3 text-sm text-muted">{{ daily.description }}</p>
        <p v-if="dailyDone" class="mt-3 text-sm font-semibold text-ok">Selesai hari ini</p>
        <NuxtLink :to="`/practice/challenges/${daily.id}`" class="btn mt-3">{{ dailyDone ? 'Buka lagi' : 'Kerjakan' }}</NuxtLink>
      </section>
    </div>

    <section class="card">
      <p class="label mb-2">Recent activity</p>
      <p v-if="!recent.length" class="text-sm text-muted">Belum ada aktivitas. Mulai dari materi pertama atau coba Playground.</p>
      <ul v-else class="divide-y divide-line">
        <li v-for="a in recent" :key="a.id" class="flex justify-between gap-3 py-2 text-sm">
          <span>{{ a.label }}</span>
          <span class="shrink-0 text-xs text-muted">{{ formatDateTime(a.createdAt) }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
