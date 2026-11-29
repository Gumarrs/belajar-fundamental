<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { logActivity } from '~~/lib/storage/actions'
import { challenges } from '~~/data/challenges'
import type { Challenge, Difficulty, Verdict } from '~~/types'

const level = ref<'Mixed' | Difficulty>('Mixed')
const count = ref(3)
const minutes = ref(30)
const state = ref<'setup' | 'running' | 'finished'>('setup')
const questions = ref<Challenge[]>([])
const active = ref(0)
const accepted = ref(new Set<string>())
const left = ref(0)
const notes = ref('')
const saved = ref(false)
let startedAt = 0
let deadline = 0
let timer: ReturnType<typeof setInterval> | undefined

const clock = computed(() => `${Math.floor(left.value / 60)}:${String(left.value % 60).padStart(2, '0')}`)
const duration = ref(0)

function start() {
  const pool = challenges.filter(c => level.value === 'Mixed' || c.difficulty === level.value)
  questions.value = [...pool].sort(() => Math.random() - 0.5).slice(0, count.value)
  active.value = 0
  accepted.value = new Set()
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
  await db.interviews.add({ solved: accepted.value.size, total: questions.value.length, durationSec: duration.value, notes: notes.value, createdAt: Date.now() })
  await logActivity('interview', `Mock interview: ${accepted.value.size}/${questions.value.length}`)
}
onBeforeUnmount(() => clearInterval(timer))
onBeforeRouteLeave(() => state.value !== 'running' || window.confirm('Sesi interview masih berjalan. Keluar?'))
</script>

<template>
  <div>
    <PageHeader title="Mock Interview" description="Timed test dari bank soal: tanpa hint dan solusi. Simulasi ini belum memiliki pewawancara AI.">
      <template v-if="state === 'running'">
        <span class="badge font-mono !text-base" :class="left < 300 ? '!text-red-600' : ''">{{ clock }}</span>
        <button class="btn-danger" @click="finish">Selesaikan</button>
      </template>
    </PageHeader>

    <form v-if="state === 'setup'" class="card mx-auto max-w-md space-y-3 text-sm" @submit.prevent="start">
      <label class="block">Tingkat
        <select v-model="level" class="input mt-1"><option v-for="l in ['Mixed', 'Beginner', 'Easy', 'Medium', 'Hard']" :key="l">{{ l }}</option></select>
      </label>
      <label class="block">Jumlah soal
        <select v-model.number="count" class="input mt-1"><option v-for="n in [1, 2, 3]" :key="n" :value="n">{{ n }}</option></select>
      </label>
      <label class="block">Durasi
        <select v-model.number="minutes" class="input mt-1"><option v-for="n in [15, 30, 45, 60]" :key="n" :value="n">{{ n }} menit</option></select>
      </label>
      <button type="submit" class="btn-primary w-full">Mulai</button>
    </form>

    <template v-else-if="state === 'running'">
      <div class="mb-3 flex flex-wrap gap-2">
        <button v-for="(q, i) in questions" :key="q.id" :class="active === i ? 'btn-primary' : 'btn'" @click="active = i">
          <UIcon v-if="accepted.has(q.id)" name="i-lucide-check" class="size-4" /> Soal {{ i + 1 }}: {{ q.title }}
        </button>
      </div>
      <div v-for="(q, i) in questions" v-show="active === i" :key="q.id">
        <ChallengeWorkspace :challenge="q" exam @verdict="v => onVerdict(q.id, v)" />
      </div>
    </template>

    <section v-else class="card mx-auto max-w-lg space-y-3">
      <h2 class="text-lg font-bold">Hasil: {{ accepted.size }}/{{ questions.length }} Accepted</h2>
      <p class="text-sm text-muted">Waktu terpakai {{ Math.floor(duration / 60) }} menit {{ duration % 60 }} detik.</p>
      <NuxtLink v-for="q in questions" :key="q.id" :to="`/practice/challenges/${q.id}`" class="block text-sm text-brand">
        {{ accepted.has(q.id) ? 'Selesai' : 'Pelajari' }}: {{ q.title }}
      </NuxtLink>
      <textarea v-model="notes" class="input" rows="3" placeholder="Refleksi: apa yang perlu diperbaiki?" aria-label="Refleksi" />
      <div class="flex gap-2">
        <button class="btn-primary" :disabled="saved" @click="save">{{ saved ? 'Tersimpan' : 'Simpan hasil' }}</button>
        <button class="btn" @click="state = 'setup'">Sesi baru</button>
      </div>
    </section>
  </div>
</template>
