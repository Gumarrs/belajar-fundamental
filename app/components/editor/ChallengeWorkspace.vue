<script setup lang="ts">
import { useSettings } from '~/composables/useSettings'
import { db } from '~~/lib/storage/db'
import { logActivity, setSetting } from '~~/lib/storage/actions'
import { runTests, TimeoutError } from '~~/lib/runner/client'
import { starterCode, type CodeLang } from '~~/lib/runner/starter'
import { deepEqual } from '~~/lib/utils/compare'
import type { CaseResult, Challenge, Verdict } from '~~/types'

const props = defineProps<{ challenge: Challenge; exam?: boolean }>()
const emit = defineEmits<{ verdict: [Verdict] }>()

const settings = useSettings()
const language = ref<CodeLang>('javascript')
const code = ref('')
const loaded = ref(false)
const running = ref(false)
const status = ref('')
const runtimeError = ref<string | null>(null)
const verdict = ref<Verdict | null>(null)
const results = ref<(CaseResult & { passed: boolean })[]>([])
const noted = ref(false)

const draftKey = () => `draft:challenge:${props.challenge.id}:${language.value}`
const show = (v: unknown) => JSON.stringify(v)

async function load() {
  loaded.value = false
  verdict.value = null
  results.value = []
  runtimeError.value = null
  const saved = props.exam ? undefined : (await db.settings.get(draftKey()))?.value as string | undefined
  code.value = saved ?? starterCode(props.challenge, language.value)
  loaded.value = true
}
async function selectLanguage(lang: CodeLang) {
  if (!props.exam) await setSetting(draftKey(), code.value)
  language.value = lang
  await load()
}
onMounted(load)
onBeforeUnmount(() => { if (loaded.value && !props.exam) setSetting(draftKey(), code.value) })

async function submit() {
  if (running.value || !loaded.value) return
  running.value = true
  verdict.value = null
  results.value = []
  runtimeError.value = null
  noted.value = false
  const c = props.challenge
  const lang = language.value
  const source = code.value
  if (!props.exam) await setSetting(draftKey(), source)
  let outcome: Verdict | null = null
  try {
    const cases = c.tests.map(t => JSON.parse(JSON.stringify(t.args)))
    const raw = await runTests(lang, source, c.fn, cases, settings.value.timeoutSec * 1000, s => { status.value = s })
    results.value = raw.map((r, i) => ({ ...r, passed: r.ok && deepEqual(r.value, c.tests[i]!.expected) }))
    outcome = results.value.some(r => !r.ok) ? 'Runtime Error' : results.value.every(r => r.passed) ? 'Accepted' : 'Wrong Answer'
  } catch (e) {
    runtimeError.value = (e as Error).message
    // Timeout dihitung sebagai percobaan; kegagalan memuat runtime tidak.
    if (e instanceof TimeoutError) outcome = 'Runtime Error'
  }
  status.value = ''
  if (outcome) {
    verdict.value = outcome
    await db.attempts.add({
      challengeId: c.id, language: lang, verdict: outcome, code: source, createdAt: Date.now(),
      passed: results.value.filter(r => r.passed).length, total: c.tests.length
    })
    await logActivity('challenge', `${c.title}: ${outcome}`)
    emit('verdict', outcome)
  }
  running.value = false
}

async function addMistake() {
  await db.mistakes.add({
    title: `${props.challenge.title} (${verdict.value})`,
    problem: runtimeError.value ?? results.value.find(r => !r.passed)?.error ?? 'Output tidak sesuai expected.',
    fix: '', tag: props.challenge.category, resolved: false, createdAt: Date.now()
  })
  noted.value = true
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2">
    <section class="card min-w-0 space-y-4 text-sm">
      <div class="flex flex-wrap items-center gap-2">
        <DifficultyBadge :level="challenge.difficulty" />
        <span class="badge">{{ challenge.category }}</span>
      </div>
      <p>{{ challenge.description }}</p>
      <div><p class="label">Input</p><p>{{ challenge.input }}</p></div>
      <div><p class="label">Output</p><p>{{ challenge.output }}</p></div>
      <div>
        <p class="label mb-1">Example</p>
        <pre v-for="(t, i) in challenge.tests.slice(0, 2)" :key="i" class="code-block mb-2">{{ challenge.fn }}({{ t.args.map(show).join(', ') }})
→ {{ show(t.expected) }}</pre>
      </div>
      <div>
        <p class="label">Constraints</p>
        <ul class="list-disc pl-5"><li v-for="x in challenge.constraints" :key="x">{{ x }}</li></ul>
      </div>
      <template v-if="!exam">
        <details><summary class="cursor-pointer font-medium">Hint</summary><p class="mt-2">{{ challenge.hint }}</p></details>
        <details>
          <summary class="cursor-pointer font-medium">Solution dan Big O</summary>
          <pre class="code-block mt-2">{{ challenge.solution[language] }}</pre>
          <p class="mt-2">Time: <b>{{ challenge.time }}</b> · Space: <b>{{ challenge.space }}</b></p>
        </details>
      </template>
    </section>

    <section class="min-w-0 space-y-3">
      <div class="flex flex-wrap items-center gap-2">
        <select class="input w-40" :value="language" :disabled="running" aria-label="Bahasa" @change="selectLanguage(($event.target as HTMLSelectElement).value as CodeLang)">
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
        </select>
        <button class="btn-primary" :disabled="running || !loaded" @click="submit"><UIcon name="i-lucide-play" class="size-4" /> Jalankan Test</button>
        <button class="btn" :disabled="running" @click="code = starterCode(challenge, language)">Reset</button>
        <span class="text-xs text-muted">{{ status }}</span>
      </div>
      <CodeEditor v-if="loaded" v-model="code" :language="language" height="340px" @run="submit" />

      <p v-if="runtimeError" class="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{{ runtimeError }}</p>
      <div v-if="verdict" class="card !p-3" aria-live="polite">
        <div class="flex items-center justify-between gap-2">
          <p class="w-fit font-bold" :class="verdict === 'Accepted' ? 'anim-pop text-ok' : 'anim-shake text-red-600'">{{ verdict }}</p>
          <button v-if="verdict !== 'Accepted'" class="btn text-xs" :disabled="noted" @click="addMistake">{{ noted ? 'Tercatat' : 'Catat ke Mistake Notebook' }}</button>
        </div>
        <ul class="mt-2 space-y-2">
          <li v-for="(r, i) in results" :key="i" class="rounded-lg border border-line p-2 text-xs">
            <p class="font-semibold" :class="r.passed ? 'text-ok' : 'text-red-600'">Test {{ i + 1 }}: {{ r.passed ? 'lolos' : 'gagal' }}</p>
            <div v-if="!r.passed && !exam" class="mt-1 font-mono break-all whitespace-pre-wrap">
              <p>args: {{ show(challenge.tests[i]?.args) }}</p>
              <p>expected: {{ show(challenge.tests[i]?.expected) }}</p>
              <p>{{ r.error ? r.error : 'got: ' + show(r.value) }}</p>
            </div>
            <pre v-if="r.stdout" class="mt-1 max-h-24 overflow-auto font-mono text-muted">{{ r.stdout }}</pre>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
