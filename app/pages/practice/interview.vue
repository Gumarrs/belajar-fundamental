<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { logActivity } from '~~/lib/storage/actions'
import { challenges, sqlChallenges, theoryQuestions } from '~~/data/challenges'
import type { Challenge, Difficulty, SqlChallenge, TheoryQuestion, Verdict } from '~~/types'

type Mode = 'coding' | 'sql' | 'theory' | 'mixed'
type Item =
  | { kind: 'coding'; id: string; title: string; data: Challenge }
  | { kind: 'sql'; id: string; title: string; data: SqlChallenge }
  | { kind: 'theory'; id: string; title: string; data: TheoryQuestion }

const modes: { value: Mode; label: string }[] = [
  { value: 'coding', label: 'Coding (JavaScript / Python)' },
  { value: 'sql', label: 'SQL Query' },
  { value: 'theory', label: 'Teori (pilihan ganda)' },
  { value: 'mixed', label: 'Campuran (coding + SQL + teori)' }
]
const defaultCount: Record<Mode, number> = { coding: 3, sql: 3, theory: 10, mixed: 6 }

const mode = ref<Mode>('coding')
const level = ref<'Mixed' | Difficulty>('Mixed')
const count = ref(3)
const minutes = ref(30)
const state = ref<'setup' | 'running' | 'finished'>('setup')
const questions = ref<Item[]>([])
const active = ref(0)
const accepted = ref(new Set<string>())
const answers = ref<Record<string, number>>({})
const left = ref(0)
const notes = ref('')
const saved = ref(false)
const noQuestions = ref(false)
let startedAt = 0
let deadline = 0
let timer: ReturnType<typeof setInterval> | undefined

const clock = computed(() => `${Math.floor(left.value / 60)}:${String(left.value % 60).padStart(2, '0')}`)
const duration = ref(0)
const theoryItems = computed(() => questions.value.filter((q): q is Extract<Item, { kind: 'theory' }> => q.kind === 'theory'))
const theoryCorrect = computed(() => theoryItems.value.filter(q => answers.value[q.id] === q.data.answer).length)
const score = computed(() => accepted.value.size + theoryCorrect.value)
const modeLabel = computed(() => modes.find(m => m.value === mode.value)!.label)
const isAnswered = (q: Item) => q.kind === 'theory' ? answers.value[q.id] !== undefined : accepted.value.has(q.id)

watch(mode, (m) => { count.value = defaultCount[m] })

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!]
  }
  return a
}

function pickQuestions(): Item[] {
  const ok = (d: Difficulty) => level.value === 'Mixed' || d === level.value
  const pools: Record<Exclude<Mode, 'mixed'>, Item[]> = {
    coding: challenges.filter(c => ok(c.difficulty)).map(c => ({ kind: 'coding', id: c.id, title: c.title, data: c })),
    sql: sqlChallenges.filter(c => ok(c.difficulty)).map(c => ({ kind: 'sql', id: c.id, title: c.title, data: c })),
    theory: theoryQuestions.filter(q => ok(q.difficulty)).map(q => ({ kind: 'theory', id: q.id, title: q.topic, data: q }))
  }
  const n = count.value
  if (mode.value !== 'mixed') return shuffle(pools[mode.value]).slice(0, n)
  // Campuran: separuh coding, seperempat SQL, sisanya teori. Kekurangan diisi dari pool lain.
  const nCoding = Math.ceil(n / 2)
  const nSql = Math.floor(n / 4)
  const chosen = [
    ...shuffle(pools.coding).slice(0, nCoding),
    ...shuffle(pools.sql).slice(0, nSql),
    ...shuffle(pools.theory).slice(0, n - nCoding - nSql)
  ]
  if (chosen.length < n) {
    const used = new Set(chosen.map(c => c.id))
    chosen.push(...shuffle([...pools.coding, ...pools.sql, ...pools.theory].filter(c => !used.has(c.id))).slice(0, n - chosen.length))
  }
  return chosen
}

function start() {
  const picked = pickQuestions()
  noQuestions.value = picked.length === 0
  if (!picked.length) return
  questions.value = picked
  active.value = 0
  accepted.value = new Set()
  answers.value = {}
  notes.value = ''
  saved.value = false
  startedAt = Date.now()
  deadline = startedAt + minutes.value * 60_000
  left.value = minutes.value * 60
  state.value = 'running'
  // Sisa waktu dihitung dari deadline agar tetap akurat saat tab tidak aktif.
  timer = setInterval(() => {
    left.value = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
    if (!left.value) finish()
  }, 500)
}
function finish() {
  clearInterval(timer)
  duration.value = Math.round((Math.min(Date.now(), deadline) - startedAt) / 1000)
  state.value = 'finished'
}
function onVerdict(id: string, verdict: Verdict) {
  if (state.value === 'running' && verdict === 'Accepted') accepted.value = new Set(accepted.value).add(id)
}
async function save() {
  saved.value = true
  await db.interviews.add({ solved: score.value, total: questions.value.length, durationSec: duration.value, notes: notes.value, createdAt: Date.now() })
  await logActivity('interview', `Mock interview (${modeLabel.value}): ${score.value}/${questions.value.length}`)
}
onBeforeUnmount(() => clearInterval(timer))
onBeforeRouteLeave(() => state.value !== 'running' || window.confirm('Sesi interview masih berjalan. Keluar?'))
</script>

<template>
  <div>
    <PageHeader title="Mock Interview" description="Timed test dari bank soal: tanpa hint dan solusi. Pilih coding, SQL, teori, atau campuran. Simulasi ini belum memiliki pewawancara AI.">
      <template v-if="state === 'running'">
        <span class="badge font-mono !text-base" :class="left < 300 ? '!text-red-600' : ''">{{ clock }}</span>
        <button class="btn-danger" @click="finish">Selesaikan</button>
      </template>
    </PageHeader>

    <form v-if="state === 'setup'" class="card mx-auto max-w-md space-y-3 text-sm" @submit.prevent="start">
      <label class="block">Jenis soal
        <select v-model="mode" class="input mt-1"><option v-for="m in modes" :key="m.value" :value="m.value">{{ m.label }}</option></select>
      </label>
      <label class="block">Tingkat
        <select v-model="level" class="input mt-1"><option v-for="l in ['Mixed', 'Beginner', 'Easy', 'Medium', 'Hard']" :key="l">{{ l }}</option></select>
      </label>
      <label class="block">Jumlah soal
        <select v-model.number="count" class="input mt-1"><option v-for="n in [1, 2, 3, 4, 5, 6, 8, 10, 15, 20]" :key="n" :value="n">{{ n }}</option></select>
      </label>
      <label class="block">Durasi
        <select v-model.number="minutes" class="input mt-1"><option v-for="n in [15, 30, 45, 60, 90, 120]" :key="n" :value="n">{{ n }} menit</option></select>
      </label>
      <p v-if="noQuestions" class="text-red-600">Tidak ada soal untuk kombinasi ini. Coba tingkat lain.</p>
      <button type="submit" class="btn-primary w-full">Mulai</button>
    </form>

    <template v-else-if="state === 'running'">
      <div class="mb-3 flex flex-wrap gap-2">
        <button v-for="(q, i) in questions" :key="q.id" :class="active === i ? 'btn-primary' : 'btn'" @click="active = i">
          <UIcon v-if="isAnswered(q)" name="i-lucide-check" class="size-4" />
          Soal {{ i + 1 }}: {{ q.kind === 'theory' ? 'Teori · ' + q.title : q.title }}
        </button>
      </div>
      <div v-for="(q, i) in questions" v-show="active === i" :key="q.id">
        <ChallengeWorkspace v-if="q.kind === 'coding'" :challenge="q.data" exam @verdict="v => onVerdict(q.id, v)" />
        <SqlChallengeWorkspace v-else-if="q.kind === 'sql'" :challenge="q.data" exam @verdict="v => onVerdict(q.id, v)" />
        <TheoryQuestionCard v-else :question="q.data" :model-value="answers[q.id]" @update:model-value="v => (answers[q.id] = v)" />
      </div>
    </template>

    <section v-else class="card mx-auto max-w-2xl space-y-3">
      <h2 class="text-lg font-bold">Hasil: {{ score }}/{{ questions.length }} benar</h2>
      <p class="text-sm text-muted">Waktu terpakai {{ Math.floor(duration / 60) }} menit {{ duration % 60 }} detik. Coding dan SQL dihitung bila Accepted; teori bila jawaban benar.</p>
      <template v-for="q in questions" :key="q.id">
        <NuxtLink v-if="q.kind !== 'theory'" :to="`/practice/challenges/${q.id}`" class="block text-sm text-brand">
          {{ accepted.has(q.id) ? 'Selesai' : 'Pelajari' }}: {{ q.title }}
        </NuxtLink>
      </template>
      <details v-if="theoryItems.length" class="text-sm" open>
        <summary class="cursor-pointer font-medium">Pembahasan soal teori ({{ theoryCorrect }}/{{ theoryItems.length }} benar)</summary>
        <div class="mt-3 space-y-3">
          <TheoryQuestionCard v-for="q in theoryItems" :key="q.id" :question="q.data" :model-value="answers[q.id]" reveal />
        </div>
      </details>
      <textarea v-model="notes" class="input" rows="3" placeholder="Refleksi: apa yang perlu diperbaiki?" aria-label="Refleksi" />
      <div class="flex gap-2">
        <button class="btn-primary" :disabled="saved" @click="save">{{ saved ? 'Tersimpan' : 'Simpan hasil' }}</button>
        <button class="btn" @click="state = 'setup'">Sesi baru</button>
      </div>
    </section>
  </div>
</template>
