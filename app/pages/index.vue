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
  <div class="grid gap-8 xl:grid-cols-[minmax(0,1fr)_21rem]">
    <div class="min-w-0 space-y-10">
      <!-- Halaman buku tulis: satu-satunya "hero", rata kiri, mengajak lanjut belajar -->
      <section class="notebook py-8 pl-[4.5rem] pr-6 md:pb-10 md:pr-16">
        <p class="font-hand text-2xl leading-8 text-muted">{{ greeting }}, {{ settings.name }}.</p>
        <h1 class="mt-3 max-w-[20ch] text-4xl leading-[1.1] md:text-5xl">
          <template v-if="started && nextLesson">Lanjut: <span class="marker">{{ nextLesson.title }}</span></template>
          <template v-else>Mulai dari dasar, pelan-pelan saja.</template>
        </h1>
        <p v-if="nextLesson" class="mt-5 max-w-lg leading-8 text-muted line-clamp-2">{{ nextLesson.definition }}</p>
        <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <NuxtLink :to="nextLesson ? `/learn/${nextLesson.id}` : '/learn'" class="btn-primary !px-5 !py-2.5 !text-[15px]">
            {{ started ? 'Buka materi' : 'Mulai belajar' }}
          </NuxtLink>
          <NuxtLink to="/learn" class="link text-sm">Lihat semua course</NuxtLink>
        </div>
      </section>

      <!-- Jalur belajar: urutan nyata, jadi bernomor -->
      <section>
        <div class="flex items-baseline justify-between gap-3 border-b border-ink pb-2" style="border-color: var(--c-ink)">
          <h2 class="text-xl">Jalur belajar</h2>
          <NuxtLink to="/learn" class="link text-sm">Semua course</NuxtLink>
        </div>
        <ol class="rows">
          <li v-for="s in pathSteps" :key="s.course.id">
            <NuxtLink :to="`/learn/${s.course.id}`" class="row-link">
              <span class="font-display w-6 shrink-0 text-lg font-bold text-muted">{{ s.n }}</span>
              <UIcon :name="s.course.icon" class="size-5 shrink-0 text-brand" />
              <span class="min-w-0 flex-1">
                <span class="block font-semibold">{{ s.course.title }}</span>
                <ProgressBar class="mt-2 max-w-xs" :percent="s.percent" />
              </span>
              <span class="shrink-0 text-sm" :class="s.status === 'done' ? 'font-semibold text-ok' : s.status === 'active' ? 'font-semibold text-brand' : 'text-muted'">
                <UIcon v-if="s.status === 'done'" name="i-lucide-check" class="mr-0.5 inline size-4 align-text-bottom" />{{ s.label }}
              </span>
            </NuxtLink>
          </li>
        </ol>
      </section>

      <!-- Materi berikutnya -->
      <section>
        <div class="flex items-baseline justify-between gap-3 border-b pb-2" style="border-color: var(--c-ink)">
          <h2 class="text-xl">Berikutnya</h2>
        </div>
        <ul v-if="upcoming.length" class="rows">
          <li v-for="u in upcoming" :key="u.lesson.id">
            <NuxtLink :to="`/learn/${u.lesson.id}`" class="row-link">
              <span class="min-w-0 flex-1">
                <span class="block truncate font-semibold">{{ u.lesson.title }}</span>
                <span class="line-clamp-1 text-sm text-muted">{{ u.lesson.definition }}</span>
              </span>
              <span class="hidden shrink-0 text-sm text-muted sm:block">{{ u.course?.title }}</span>
            </NuxtLink>
          </li>
        </ul>
        <p v-else class="pt-3 text-sm text-ok">Semua materi yang tersedia sudah selesai.</p>
      </section>

      <!-- Aktivitas -->
      <section>
        <div class="border-b pb-2" style="border-color: var(--c-ink)"><h2 class="text-xl">Aktivitas terakhir</h2></div>
        <p v-if="!recent.length" class="pt-3 text-sm text-muted">Belum ada aktivitas. Buka materi pertama atau coba Playground.</p>
        <ul v-else class="rows">
          <li v-for="a in recent" :key="a.id" class="flex justify-between gap-3 py-2 text-sm">
            <span>{{ a.label }}</span>
            <span class="shrink-0 text-xs text-muted">{{ formatDateTime(a.createdAt) }}</span>
          </li>
        </ul>
      </section>
    </div>

    <!-- Kolom samping -->
    <aside class="min-w-0 space-y-8">
      <section class="sticky p-5" aria-label="Tantangan hari ini">
        <p class="font-hand text-xl leading-none">Tantangan hari ini, {{ today.getDate() }} {{ dailyMonth }}</p>
        <h2 class="mt-2 text-xl">{{ daily.title }}</h2>
        <p class="mt-1 line-clamp-3 text-sm opacity-80">{{ daily.description }}</p>
        <p class="mt-2 text-xs font-semibold">{{ daily.difficulty }}<span v-if="dailyDone"> · sudah selesai hari ini</span></p>
        <NuxtLink :to="`/practice/challenges/${daily.id}`" class="btn-ink mt-3">{{ dailyDone ? 'Buka lagi' : 'Kerjakan' }}</NuxtLink>
      </section>

      <section>
        <h2 class="border-b pb-2 text-xl" style="border-color: var(--c-ink)">Progress</h2>
        <p class="font-display mt-4 text-4xl font-bold tabular-nums leading-none">{{ overall.done }}<span class="text-xl font-semibold text-muted"> dari {{ overall.total }} materi</span></p>
        <ProgressBar class="mt-3" :percent="overall.percent" />
        <dl class="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div><dt class="text-muted">Latihan selesai</dt><dd class="font-display text-2xl font-bold tabular-nums">{{ solved.size }}</dd></div>
          <div><dt class="text-muted">Hari beruntun</dt><dd class="font-display text-2xl font-bold tabular-nums">{{ streakDays }}</dd></div>
        </dl>
        <NuxtLink to="/progress" class="link mt-3 inline-block text-sm">Detail progress</NuxtLink>
      </section>

      <section>
        <h2 class="border-b pb-2 text-xl" style="border-color: var(--c-ink)">Minggu ini</h2>
        <div class="mt-4 flex h-28 items-end justify-between gap-2" role="img" :aria-label="`${week.total} aktivitas minggu ini`">
          <div v-for="d in week.days" :key="d.name" class="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <div class="flex w-full flex-1 items-end">
              <div
                class="bar w-full"
                :class="d.today ? 'bg-brand' : 'bg-slate-200'"
                style="border-radius: 2px 2px 0 0"
                :style="{ height: Math.max(8, (d.count / week.max) * 100) + '%' }"
                :title="`${d.count} aktivitas`"
              />
            </div>
            <span class="text-xs" :class="d.today ? 'font-bold' : 'text-muted'">{{ d.name }}</span>
          </div>
        </div>
        <p class="mt-2 text-xs text-muted">{{ week.total }} aktivitas</p>
      </section>
    </aside>
  </div>
</template>
