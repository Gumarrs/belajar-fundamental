<script setup lang="ts">
import { useSettings } from '~/composables/useSettings'
import { db } from '~~/lib/storage/db'
import { courses, courseLessons, allLessonsInOrder } from '~~/data/roadmap'
import { dailyChallenge } from '~~/data/challenges'
import { formatDateTime, dateKey, streak } from '~~/lib/utils/date'

const settings = useSettings()
const { done, completed, solved, overall, courseProgress } = useProgress()
const recent = useLive(() => db.activity.orderBy('createdAt').reverse().limit(6).toArray(), [])
const activityDays = useLive(() => db.activity.toArray(), [])

const hour = new Date().getHours()
const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 19 ? 'Selamat sore' : 'Selamat malam'
const daily = dailyChallenge()
const attempts = useLive(() => db.attempts.where('challengeId').equals(daily.id).toArray(), [])
const dailyDone = computed(() => attempts.value.some(a => a.verdict === 'Accepted' && dateKey(a.createdAt) === dateKey()))
const today = new Date()
const dailyMonth = today.toLocaleString('id-ID', { month: 'short', year: 'numeric' })

const streakDays = computed(() => streak(new Set(activityDays.value.map(a => a.date))))

// Course aktif = course dari materi yang terakhir diselesaikan.
const current = computed(() => {
  const last = [...done.value].sort((a, b) => b.completedAt - a.completedAt)[0]
  return courses.find(c => c.id === last?.courseId) ?? courses[0]!
})
const nextLesson = computed(() =>
  courseLessons(current.value).find(l => !completed.value.has(l.id))
  ?? allLessonsInOrder.find(l => !completed.value.has(l.id)))
const started = computed(() => done.value.length > 0)

// Jalur belajar: 4 course inti sesuai urutan roadmap.
const pathIds = ['fundamentals', 'python', 'sql', 'data-structures']
const pathSteps = computed(() => {
  let firstOpen = true
  return pathIds.flatMap((id, i) => {
    const course = courses.find(c => c.id === id)
    if (!course) return []
    const p = courseProgress(id)
    let status: 'done' | 'active' | 'idle' = 'idle'
    if (p.total && p.done === p.total) status = 'done'
    else if (p.done > 0 || firstOpen) { status = 'active'; firstOpen = false }
    const label = status === 'done' ? 'Selesai' : status === 'active' ? (p.done > 0 ? 'Lanjut' : 'Mulai') : 'Belum mulai'
    return [{ n: i + 1, course, status, label, percent: p.percent }]
  })
})

// Materi berikutnya (maks. 3) yang belum selesai.
const upcoming = computed(() => allLessonsInOrder.filter(l => !completed.value.has(l.id)).slice(0, 3).map((l) => {
  const course = courses.find(c => c.id === l.id.split('/')[0])
  return { lesson: l, course }
}))

// Statistik minggu ini (Senin - Minggu): jumlah aktivitas per hari.
const week = computed(() => {
  const counts = new Map<string, number>()
  for (const a of activityDays.value) counts.set(a.date, (counts.get(a.date) ?? 0) + 1)
  const monday = new Date()
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  const names = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
  const days = names.map((name, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    const key = dateKey(d.getTime())
    return { name, count: counts.get(key) ?? 0, today: key === dateKey() }
  })
  const max = Math.max(1, ...days.map(d => d.count))
  return { days, max, total: days.reduce((s, d) => s + d.count, 0) }
})
</script>

<template>
  <div class="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
    <!-- Kolom utama -->
    <div class="min-w-0 space-y-5">
      <!-- Hero -->
      <section class="hero relative overflow-hidden rounded-3xl p-6 md:p-8">
        <div class="relative z-10 max-w-md">
          <span class="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium">
            {{ greeting }}, {{ settings.name }} <span aria-hidden="true">👋</span>
          </span>
          <h1 class="mt-3 text-4xl font-extrabold italic leading-[1.05] tracking-tight text-ink md:text-5xl">
            Belajar Bareng
            <span class="block text-brand">Kak Agus</span>
          </h1>
          <svg viewBox="0 0 200 8" class="-mt-1 h-2 w-48" aria-hidden="true"><path d="M2 5 C 50 1, 150 1, 198 4" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linecap="round" /></svg>
          <p class="mt-4 max-w-sm text-[15px] text-muted">
            Tingkatkan skill programming kamu secara bertahap dan menyenangkan!
          </p>
          <NuxtLink :to="nextLesson ? `/learn/${nextLesson.id}` : '/learn'" class="cta mt-5">
            {{ started ? 'Lanjut Belajar' : 'Mulai Belajar' }} <UIcon name="i-lucide-arrow-right" class="size-4" />
          </NuxtLink>
          <p v-if="nextLesson && started" class="mt-3 text-sm text-muted">Berikutnya: <b class="text-ink">{{ nextLesson.title }}</b></p>
        </div>
        <div class="pointer-events-none absolute -bottom-2 right-2 hidden h-[110%] w-[48%] md:block">
          <HeroIllustration />
        </div>
      </section>

      <!-- Jalur pembelajaran -->
      <section class="card">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="icon-chip"><UIcon name="i-lucide-graduation-cap" class="size-5" /></span>
            <div>
              <h2 class="text-lg font-bold">Jalur Pembelajaran</h2>
              <p class="text-sm text-muted">Ikuti roadmap belajar untuk menjadi developer yang lebih baik.</p>
            </div>
          </div>
          <NuxtLink to="/learn" class="shrink-0 text-sm font-semibold text-brand">Lihat Semua →</NuxtLink>
        </div>
        <ol class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="s in pathSteps" :key="s.course.id">
            <NuxtLink :to="`/learn/${s.course.id}`" class="path-step" :class="{ 'is-active': s.status !== 'idle' }">
              <span class="step-num" :class="s.status === 'idle' ? 'bg-slate-200 text-slate-600' : 'bg-blue-600 text-white'">
                <UIcon v-if="s.status === 'done'" name="i-lucide-check" class="size-3" />
                <template v-else>{{ s.n }}</template>
              </span>
              <UIcon :name="s.course.icon" class="size-8 text-brand" />
              <span class="text-center text-sm font-semibold leading-snug">{{ s.course.title }}</span>
              <span class="pill" :class="s.status === 'idle' ? 'pill-idle' : s.status === 'done' ? 'pill-ok' : 'pill-on'">{{ s.label }}</span>
            </NuxtLink>
          </li>
        </ol>
      </section>

      <!-- Materi terbaru -->
      <section class="card">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="icon-chip"><UIcon name="i-lucide-book-open" class="size-5" /></span>
            <div>
              <h2 class="text-lg font-bold">Materi Terbaru</h2>
              <p class="text-sm text-muted">Pembelajaran berikutnya untuk kamu.</p>
            </div>
          </div>
          <NuxtLink to="/learn" class="shrink-0 text-sm font-semibold text-brand">Lihat Semua →</NuxtLink>
        </div>
        <ul v-if="upcoming.length" class="mt-4 space-y-3">
          <li v-for="u in upcoming" :key="u.lesson.id">
            <NuxtLink :to="`/learn/${u.lesson.id}`" class="lesson-row">
              <span class="lesson-thumb"><UIcon :name="u.course?.icon ?? 'i-lucide-book'" class="size-7 text-white" /></span>
              <span class="min-w-0 flex-1">
                <span class="block truncate font-semibold">{{ u.lesson.title }}</span>
                <span class="line-clamp-1 text-sm text-muted">{{ u.lesson.definition }}</span>
              </span>
              <span class="pill pill-ok hidden shrink-0 sm:inline-flex">{{ u.course?.level ?? 'Beginner' }}</span>
            </NuxtLink>
          </li>
        </ul>
        <p v-else class="mt-4 text-sm text-ok">Semua materi yang tersedia sudah selesai. Mantap!</p>
      </section>

      <!-- Aktivitas terakhir -->
      <section class="card">
        <h2 class="text-lg font-bold">Aktivitas Terakhir</h2>
        <p v-if="!recent.length" class="mt-2 text-sm text-muted">Belum ada aktivitas. Mulai dari materi pertama atau coba Playground.</p>
        <ul v-else class="mt-2 divide-y divide-line">
          <li v-for="a in recent" :key="a.id" class="flex justify-between gap-3 py-2 text-sm">
            <span>{{ a.label }}</span>
            <span class="shrink-0 text-xs text-muted">{{ formatDateTime(a.createdAt) }}</span>
          </li>
        </ul>
      </section>
    </div>

    <!-- Kolom samping -->
    <div class="min-w-0 space-y-5">
      <!-- Progress -->
      <section class="dark-card p-5">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-bold">Progress Belajarmu</h2>
          <NuxtLink to="/progress" class="text-xs font-semibold text-sky-300">Lihat Detail →</NuxtLink>
        </div>
        <div class="mt-4 flex items-center gap-5">
          <ProgressRing :percent="overall.percent" :size="116" :stroke="11" />
          <div>
            <p class="text-3xl font-extrabold tabular-nums">{{ overall.done }} <span class="text-slate-400">/ {{ overall.total }}</span></p>
            <p class="text-sm text-slate-300">Materi Selesai</p>
          </div>
        </div>
        <div class="mt-5 grid grid-cols-3 gap-2.5 text-center">
          <div class="mini-stat"><UIcon name="i-lucide-book-open" class="size-5 text-sky-300" /><b>{{ overall.done }}</b><span>Pelajaran</span></div>
          <div class="mini-stat"><UIcon name="i-lucide-circle-check" class="size-5 text-emerald-400" /><b>{{ solved.size }}</b><span>Latihan</span></div>
          <div class="mini-stat"><UIcon name="i-lucide-flame" class="size-5 text-orange-400" /><b>{{ streakDays }}</b><span>Hari Streak</span></div>
        </div>
      </section>

      <!-- Daily challenge -->
      <section class="card">
        <div class="flex items-center gap-3">
          <span class="icon-chip !bg-amber-50 !text-amber-500"><UIcon name="i-lucide-trophy" class="size-5" /></span>
          <div>
            <h2 class="text-lg font-bold leading-tight">Daily Challenge</h2>
            <p class="text-sm text-muted">Tantangan coding hari ini!</p>
          </div>
        </div>
        <div class="dark-card mt-4 p-4">
          <div class="flex items-center gap-3">
            <div class="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl bg-white text-slate-900">
              <span class="text-lg font-extrabold leading-none">{{ today.getDate() }}</span>
            </div>
            <p class="text-sm text-slate-300">{{ dailyMonth }}</p>
            <DifficultyBadge :level="daily.difficulty" class="ml-auto !border-white/20 !bg-white/10 !text-white" />
          </div>
          <p class="mt-3 font-semibold">{{ daily.title }}</p>
          <p class="line-clamp-2 text-sm text-slate-300">{{ daily.description }}</p>
          <p v-if="dailyDone" class="mt-2 text-sm font-semibold text-emerald-400">Selesai hari ini ✓</p>
          <NuxtLink :to="`/practice/challenges/${daily.id}`" class="cta cta-sm mt-3">
            {{ dailyDone ? 'Buka Lagi' : 'Mulai Tantangan' }} <UIcon name="i-lucide-arrow-right" class="size-4" />
          </NuxtLink>
        </div>
      </section>

      <!-- Statistik -->
      <section class="card">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-chart-column" class="size-5 text-brand" />
            <h2 class="text-lg font-bold">Statistik Belajar</h2>
          </div>
          <span class="pill pill-idle">Minggu ini</span>
        </div>
        <div class="mt-4 flex h-36 items-end justify-between gap-2" role="img" :aria-label="`${week.total} aktivitas minggu ini`">
          <div v-for="d in week.days" :key="d.name" class="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div class="flex w-full flex-1 items-end">
              <div
                class="bar w-full rounded-lg"
                :class="d.today ? 'bg-blue-600' : 'bg-blue-200'"
                :style="{ height: Math.max(12, (d.count / week.max) * 100) + '%' }"
                :title="`${d.count} aktivitas`"
              />
            </div>
            <span class="text-xs" :class="d.today ? 'font-bold text-ink' : 'text-muted'">{{ d.name }}</span>
          </div>
        </div>
        <p class="mt-3 text-xs text-muted">{{ week.total }} aktivitas minggu ini</p>
      </section>
    </div>
  </div>
</template>
