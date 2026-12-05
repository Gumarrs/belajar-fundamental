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
  <div class="space-y-8">
    <PageHeader title="Progress" description="Ringkasan belajar kamu sejauh ini." />

    <dl class="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-line pb-6 lg:grid-cols-4">
      <div>
        <dt class="text-sm text-muted">Materi selesai</dt>
        <dd class="stat-num">{{ overall.done }}<span class="text-lg font-semibold text-muted">/{{ overall.total }}</span></dd>
      </div>
      <div>
        <dt class="text-sm text-muted">Soal selesai</dt>
        <dd class="stat-num">{{ solved.size }}<span class="text-sm font-medium text-muted"> dari {{ attempts.length }} percobaan</span></dd>
      </div>
      <div>
        <dt class="text-sm text-muted">Rata-rata quiz</dt>
        <dd class="stat-num">{{ quizScore }}</dd>
      </div>
      <div>
        <dt class="text-sm text-muted">Hari beruntun</dt>
        <dd class="stat-num">{{ streak(new Set(activity.map(a => a.date))) }}<span class="text-lg font-semibold text-muted"> hari</span></dd>
      </div>
    </dl>

    <section>
      <h2 class="sec-title">Aktivitas 14 hari terakhir</h2>
      <div class="mt-4 flex h-32 items-end gap-1.5">
        <div v-for="d in days" :key="d.key" class="flex h-full flex-1 flex-col justify-end text-center" :title="`${d.key}: ${d.count} aktivitas`">
          <div class="bar bg-brand" style="border-radius: 2px 2px 0 0" :style="{ height: Math.max(d.count ? 6 : 2, (d.count / max) * 100) + '%' }" />
          <span class="mt-1 text-[10px] text-muted">{{ d.label }}</span>
        </div>
      </div>
    </section>

    <section>
      <h2 class="sec-title">Progress per course</h2>
      <ul class="rows">
        <li v-for="c in courses" :key="c.id">
          <NuxtLink :to="`/learn/${c.id}`" class="row-link text-sm">
            <span class="min-w-0 flex-1">
              <span class="block font-medium">{{ c.title }}</span>
              <ProgressBar class="mt-2 max-w-xs" :percent="courseProgress(c.id).percent" />
            </span>
            <span class="shrink-0 text-muted tabular-nums">{{ courseProgress(c.id).done }}/{{ courseProgress(c.id).total }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <div class="grid gap-8 lg:grid-cols-2">
      <section>
        <h2 class="sec-title">Bookmark</h2>
        <p v-if="!bookmarks.length" class="mt-3 text-sm text-muted">Belum ada bookmark.</p>
        <ul v-else class="rows">
          <li v-for="b in bookmarks" :key="b.lessonId">
            <NuxtLink :to="`/learn/${b.lessonId}`" class="row-link text-sm">
              <span class="flex-1 font-medium">{{ lessonMap.get(b.lessonId)?.title ?? b.lessonId }}</span>
              <span class="text-muted">{{ b.courseId }}</span>
            </NuxtLink>
          </li>
        </ul>
      </section>
      <section>
        <h2 class="sec-title">Simulasi interview terakhir</h2>
        <p v-if="!interviews.length" class="mt-3 text-sm text-muted">Belum ada sesi.</p>
        <ul v-else class="rows">
          <li v-for="i in interviews" :key="i.id" class="py-2.5 text-sm">{{ i.solved }}/{{ i.total }} soal, {{ Math.round(i.durationSec / 60) }} menit</li>
        </ul>
      </section>
    </div>
  </div>
</template>
