<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { courses } from '~~/data/roadmap'
import { lessonMap } from '~~/data/lessons'
import { dateKey, streak } from '~~/lib/utils/date'

const { overall, solved, attempts, courseProgress } = useProgress()
const activity = useLive(() => db.activity.toArray(), [])
const quizzes = useLive(() => db.quizResults.toArray(), [])
const bookmarks = useLive(() => db.bookmarks.orderBy('createdAt').reverse().toArray(), [])
const interviews = useLive(() => db.interviews.orderBy('createdAt').reverse().limit(5).toArray(), [])

const days = computed(() => {
  const counts: Record<string, number> = {}
  for (const a of activity.value) counts[a.date] = (counts[a.date] ?? 0) + 1
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (13 - i))
    const key = dateKey(d.getTime())
    return { key, label: d.getDate(), count: counts[key] ?? 0 }
  })
})
const max = computed(() => Math.max(1, ...days.value.map(d => d.count)))
const quizScore = computed(() => {
  const total = quizzes.value.reduce((s, q) => s + q.total, 0)
  return total ? Math.round((quizzes.value.reduce((s, q) => s + q.score, 0) / total) * 100) + '%' : '–'
})
</script>

<template>
  <div class="space-y-4">
    <PageHeader title="Progress Tracking" />
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Materi selesai" :value="`${overall.done}/${overall.total}`" icon="i-lucide-book-check" />
      <StatCard label="Soal selesai" :value="solved.size" :hint="`${attempts.length} percobaan`" icon="i-lucide-circle-check" />
      <StatCard label="Rata-rata quiz" :value="quizScore" icon="i-lucide-percent" />
      <StatCard label="Streak" :value="`${streak(new Set(activity.map(a => a.date)))} hari`" icon="i-lucide-flame" />
    </div>

    <section class="card">
      <p class="label mb-3">Daily activity (14 hari)</p>
      <div class="flex h-32 items-end gap-1">
        <div v-for="d in days" :key="d.key" class="flex h-full flex-1 flex-col justify-end text-center" :title="`${d.key}: ${d.count} aktivitas`">
          <div class="rounded-t bg-brand" :style="{ height: (d.count / max) * 100 + '%' }" />
          <span class="mt-1 text-[10px] text-muted">{{ d.label }}</span>
        </div>
      </div>
    </section>

    <section class="card space-y-3">
      <p class="label">Course progress</p>
      <NuxtLink v-for="c in courses" :key="c.id" :to="`/learn/${c.id}`" class="grid grid-cols-[1fr_auto] gap-x-3 text-sm">
        <span>{{ c.title }}</span><span class="text-muted">{{ courseProgress(c.id).done }}/{{ courseProgress(c.id).total }}</span>
        <ProgressBar class="col-span-2 mt-1" :percent="courseProgress(c.id).percent" />
      </NuxtLink>
    </section>

    <div class="grid gap-4 lg:grid-cols-2">
      <section class="card">
        <p class="label mb-2">Bookmarks</p>
        <p v-if="!bookmarks.length" class="text-sm text-muted">Belum ada bookmark.</p>
        <NuxtLink v-for="b in bookmarks" :key="b.lessonId" :to="`/learn/${b.lessonId}`" class="block py-1 text-sm text-brand">
          {{ lessonMap.get(b.lessonId)?.title ?? b.lessonId }} <span class="text-muted">({{ b.courseId }})</span>
        </NuxtLink>
      </section>
      <section class="card">
        <p class="label mb-2">Mock interview terakhir</p>
        <p v-if="!interviews.length" class="text-sm text-muted">Belum ada sesi.</p>
        <p v-for="i in interviews" :key="i.id" class="py-1 text-sm">{{ i.solved }}/{{ i.total }} soal · {{ Math.round(i.durationSec / 60) }} menit</p>
      </section>
    </div>
  </div>
</template>
