<script setup lang="ts">
import { useSettings } from '~/composables/useSettings'
import { db } from '~~/lib/storage/db'
import { saveCode, setSetting } from '~~/lib/storage/actions'
import { runCode, SqlSession } from '~~/lib/runner/client'
import { formatDateTime } from '~~/lib/utils/date'
import type { Language, SqlResult } from '~~/types'

const templates: Record<Language, string> = {
  python: 'name = input() or "Developer"\nprint(f"Halo, {name}!")\n\nfor i in range(1, 4):\n    print(i)\n',
  javascript: 'const name = input() || "Developer";\nconsole.log(`Halo, ${name}!`);\n\nfor (let i = 1; i <= 3; i++) console.log(i);\n',
  sql: 'SELECT name, salary FROM employees ORDER BY salary DESC;\n'
}

const settings = useSettings()
const { seed } = usePlayground()
const language = ref<Language>('python')
const code = ref('')
const stdin = ref('')
const output = ref('')
const error = ref<string | null>(null)
const tables = ref<SqlResult[]>([])
const status = ref('')
const running = ref(false)
const loaded = ref(false)
const sql = new SqlSession()
const history = useLive(() => db.codeHistory.orderBy('createdAt').reverse().limit(8).toArray(), [])

async function loadDraft(lang: Language) {
  loaded.value = false
  code.value = ((await db.settings.get(`draft:${lang}`))?.value as string) ?? templates[lang]
  language.value = lang
  loaded.value = true
}
async function selectLanguage(lang: Language) {
  if (lang === language.value) return
  await setSetting(`draft:${language.value}`, code.value)
  clear()
  await loadDraft(lang)
}

onMounted(async () => {
  if (seed.value) {
    language.value = seed.value.language
    code.value = seed.value.code
    seed.value = null
    loaded.value = true
  } else await loadDraft(language.value)
})
onBeforeUnmount(() => {
  if (loaded.value) setSetting(`draft:${language.value}`, code.value)
  sql.dispose()
})

function clear() {
  output.value = ''
  error.value = null
  tables.value = []
  status.value = ''
}

async function run() {
  if (running.value || !loaded.value) return
  clear()
  running.value = true
  const lang = language.value
  const source = code.value
  await setSetting(`draft:${lang}`, source)
  if (lang === 'sql') {
    try {
      const r = await sql.exec(source)
      tables.value = r.results
      output.value = r.results.length ? (r.truncated ? 'Hasil dibatasi 500 baris.\n' : 'Query berhasil.\n') : 'Perintah berhasil (tidak ada baris hasil).\n'
    } catch (e) {
      error.value = (e as Error).message
    }
    status.value = ''
  } else {
    const r = await runCode(lang, source, stdin.value, settings.value.timeoutSec * 1000, s => { status.value = s })
    output.value = r.stdout
    error.value = r.error
    status.value = `Selesai dalam ${r.durationMs} ms`
  }
  await saveCode(lang, source, !error.value)
  running.value = false
}

function reset() {
  code.value = templates[language.value]
  stdin.value = ''
  clear()
}
function restore(item: { language: Language; code: string }) {
  language.value = item.language
  code.value = item.code
  clear()
}
</script>

<template>
  <div>
    <PageHeader title="Code Playground" description="Python (Pyodide), JavaScript (Web Worker), dan SQL (SQLite WASM) dijalankan langsung di browser. Ctrl/⌘ + Enter untuk run.">
      <select class="input w-40" :value="language" :disabled="running" aria-label="Bahasa" @change="selectLanguage(($event.target as HTMLSelectElement).value as Language)">
        <option value="python">Python</option>
        <option value="javascript">JavaScript</option>
        <option value="sql">SQL</option>
      </select>
      <button class="btn-primary" :disabled="running || !loaded" @click="run"><UIcon name="i-lucide-play" class="size-4" /> Run Code</button>
      <button class="btn" :disabled="running" @click="reset"><UIcon name="i-lucide-rotate-ccw" class="size-4" /> Reset</button>
      <button class="btn" @click="clear"><UIcon name="i-lucide-eraser" class="size-4" /> Clear Console</button>
    </PageHeader>

    <div class="grid gap-4 lg:grid-cols-5">
      <div class="min-w-0 lg:col-span-3">
        <CodeEditor v-if="loaded" v-model="code" :language="language" height="520px" @run="run" />
      </div>
      <div class="min-w-0 space-y-3 lg:col-span-2">
        <div v-if="language !== 'sql'">
          <label class="label" for="stdin">Input (satu baris per input())</label>
          <textarea id="stdin" v-model="stdin" rows="3" class="input mt-1 font-mono" />
        </div>
        <div class="flex items-center justify-between">
          <span class="label">Output</span>
          <span class="text-xs text-muted">{{ status }}</span>
        </div>
        <OutputTerminal :output="output" :error="error" />
        <p v-if="error" class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">Eksekusi menghasilkan error. Detail ada di konsol.</p>
      </div>
    </div>

    <SqlResultTable v-if="tables.length" :results="tables" class="mt-4" />

    <section class="mt-6">
      <div class="mb-2 flex items-center justify-between">
        <h2 class="font-semibold">Code history</h2>
        <NuxtLink to="/history" class="text-sm text-brand">Lihat semua</NuxtLink>
      </div>
      <EmptyState v-if="!history.length">Belum ada kode yang dijalankan.</EmptyState>
      <ul v-else class="card divide-y divide-line !py-1">
        <li v-for="item in history" :key="item.id" class="flex items-center gap-3 py-2 text-sm">
          <span class="badge">{{ item.language }}</span>
          <code class="min-w-0 flex-1 truncate font-mono text-xs">{{ item.code }}</code>
          <span class="hidden text-xs text-muted sm:inline">{{ formatDateTime(item.createdAt) }}</span>
          <button class="btn" :disabled="running" @click="restore(item)">Muat</button>
        </li>
      </ul>
    </section>
  </div>
</template>
