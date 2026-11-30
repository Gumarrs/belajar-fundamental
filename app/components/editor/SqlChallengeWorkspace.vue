<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { logActivity } from '~~/lib/storage/actions'
import { SqlSession } from '~~/lib/runner/client'
import { deepEqual } from '~~/lib/utils/compare'
import type { SqlChallenge, SqlResult, Verdict } from '~~/types'

const props = defineProps<{ challenge: SqlChallenge; exam?: boolean }>()
const emit = defineEmits<{ verdict: [Verdict] }>()
const code = ref('-- tulis query di sini\n')
const results = ref<SqlResult[]>([])
const verdict = ref<Verdict | null>(null)
const error = ref<string | null>(null)
const running = ref(false)
const session = new SqlSession()
onBeforeUnmount(() => session.dispose())

function normalize(result: SqlResult | undefined) {
  const rows = result?.values ?? []
  return props.challenge.ordered ? rows : [...rows].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
}

async function submit() {
  if (running.value) return
  running.value = true
  error.value = null
  verdict.value = null
  results.value = []
  const source = code.value
  let expected: SqlResult | undefined
  try {
    await session.reset()
    expected = (await session.exec(props.challenge.solution)).results.at(-1)
    await session.reset()
  } catch (e) {
    error.value = (e as Error).message
    running.value = false
    return
  }
  try {
    results.value = (await session.exec(source)).results
    const actual = results.value.at(-1)
    verdict.value = actual && deepEqual(normalize(actual), normalize(expected)) ? 'Accepted' : 'Wrong Answer'
  } catch (e) {
    error.value = (e as Error).message
    verdict.value = 'Runtime Error'
  }
  await db.attempts.add({
    challengeId: props.challenge.id, language: 'sql', verdict: verdict.value, code: source,
    passed: verdict.value === 'Accepted' ? 1 : 0, total: 1, createdAt: Date.now()
  })
  await logActivity('challenge', `${props.challenge.title}: ${verdict.value}`)
  emit('verdict', verdict.value)
  running.value = false
}
</script>

<template>
  <div class="space-y-4">
    <section class="card space-y-3 text-sm">
      <DifficultyBadge :level="challenge.difficulty" />
      <p>{{ challenge.description }}</p>
      <p class="text-muted">Tabel: departments, employees, products, customers, orders, categories, projects, assignments, logins, reviews, daily_revenue, salary_history. Struktur kolom bisa dilihat di SQL Playground. Nilai dan urutan kolom harus sesuai deskripsi.</p>
      <template v-if="!exam">
        <details><summary class="cursor-pointer font-medium">Hint</summary><p class="mt-2">{{ challenge.hint }}</p></details>
        <details><summary class="cursor-pointer font-medium">Solution</summary><pre class="code-block mt-2">{{ challenge.solution }}</pre></details>
      </template>
    </section>
    <CodeEditor v-model="code" language="sql" height="220px" @run="submit" />
    <div class="flex items-center gap-3">
      <button class="btn-primary" :disabled="running" @click="submit"><UIcon name="i-lucide-play" class="size-4" /> Periksa Query</button>
      <p v-if="verdict" class="w-fit font-bold" :class="verdict === 'Accepted' ? 'anim-pop text-ok' : 'anim-shake text-red-600'">{{ verdict }}</p>
    </div>
    <p v-if="error" class="rounded-lg border border-red-200 bg-red-50 p-3 font-mono text-sm text-red-700">{{ error }}</p>
    <SqlResultTable :results="results" />
  </div>
</template>
