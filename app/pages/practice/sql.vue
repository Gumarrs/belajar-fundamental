<script setup lang="ts">
import { saveCode } from '~~/lib/storage/actions'
import { SqlSession } from '~~/lib/runner/client'
import type { SqlResult, TableInfo } from '~~/types'

const examples = [
  { label: 'Create Table', code: "CREATE TABLE notes (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER DEFAULT 0);" },
  { label: 'Insert Data', code: "INSERT INTO customers (name, city, email) VALUES ('Wawan', 'Bogor', 'wawan@example.com');\nSELECT * FROM customers;" },
  { label: 'JOIN', code: 'SELECT c.name AS customer, p.name AS product, o.quantity\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nJOIN products p ON p.id = o.product_id;' },
  { label: 'GROUP BY', code: 'SELECT d.name, COUNT(e.id) AS total, AVG(e.salary) AS rata\nFROM departments d LEFT JOIN employees e ON e.department_id = d.id\nGROUP BY d.id;' }
]

const { seed } = usePlayground()
const code = ref(seed.value?.language === 'sql' ? seed.value.code : 'SELECT * FROM employees;')
seed.value = null
const session = new SqlSession()
const schema = ref<TableInfo[]>([])
const results = ref<SqlResult[]>([])
const message = ref('Memuat SQLite WASM…')
const error = ref<string | null>(null)
const busy = ref(true)

async function refresh() {
  schema.value = await session.schema()
}
async function guard(action: () => Promise<string>) {
  busy.value = true
  error.value = null
  try {
    message.value = await action()
  } catch (e) {
    message.value = ''
    error.value = (e as Error).message
  }
  try { await refresh() } catch (e) { error.value ??= (e as Error).message }
  busy.value = false
}
async function run() {
  if (busy.value) return
  const source = code.value
  results.value = []
  await guard(async () => {
    const r = await session.exec(source)
    results.value = r.results
    return r.results.length ? (r.truncated ? 'Hasil dibatasi 500 baris.' : 'Query berhasil.') : 'Perintah berhasil.'
  })
  await saveCode('sql', source, !error.value)
}
const reset = () => guard(async () => {
  await session.reset()
  results.value = []
  return 'Database dikembalikan ke data sampel.'
})
function preview(name: string) {
  code.value = `SELECT * FROM "${name}" LIMIT 100;`
  run()
}

onMounted(() => guard(async () => 'Sample database siap.'))
onBeforeUnmount(() => session.dispose())
</script>

<template>
  <div>
    <PageHeader title="SQL Playground" description="SQLite WASM dengan sample database. Perubahan tersimpan selama halaman ini terbuka; refresh atau pindah halaman akan memulai ulang database.">
      <button class="btn-primary" :disabled="busy" @click="run"><UIcon name="i-lucide-play" class="size-4" /> Run Query</button>
      <button class="btn" :disabled="busy" @click="reset"><UIcon name="i-lucide-database" class="size-4" /> Sample Database</button>
    </PageHeader>

    <div class="grid gap-4 lg:grid-cols-4">
      <aside class="card !p-3">
        <p class="label mb-2">Database Explorer</p>
        <details v-for="t in schema" :key="t.name" class="border-b border-line py-1 last:border-0">
          <summary class="cursor-pointer text-sm font-medium">{{ t.name }} <span class="text-xs text-muted">({{ t.rows }})</span></summary>
          <ul class="my-1 pl-4 font-mono text-xs text-muted">
            <li v-for="c in t.columns" :key="c.name">{{ c.name }} {{ c.type }}<span v-if="c.pk" class="text-brand"> PK</span></li>
          </ul>
          <button class="btn mb-1 !py-0.5 text-xs" @click="preview(t.name)">Lihat data</button>
        </details>
      </aside>
      <div class="min-w-0 space-y-3 lg:col-span-3">
        <div class="flex flex-wrap gap-2">
          <button v-for="ex in examples" :key="ex.label" class="btn text-xs" @click="code = ex.code">{{ ex.label }}</button>
        </div>
        <CodeEditor v-model="code" language="sql" height="260px" @run="run" />
        <p v-if="error" class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 font-mono text-sm text-red-700">{{ error }}</p>
        <p v-else class="text-sm text-muted">{{ message }}</p>
        <SqlResultTable :results="results" />
      </div>
    </div>
  </div>
</template>
