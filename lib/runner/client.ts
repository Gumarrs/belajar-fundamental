import JsWorker from '../../workers/js.worker?worker'
import PythonWorker from '../../workers/python.worker?worker'
import SqlWorker from '../../workers/sql.worker?worker'
import { sampleSql } from '../../data/sample-db'
import type { CaseResult, RunResult, SqlResult, TableInfo } from '../../types'
import type { CodeLang } from './starter'

export class TimeoutError extends Error {}
const LOAD_TIMEOUT = 90_000
let nextId = 1

/** Kirim pesan ke worker dan tunggu balasan dengan id sama, dibatasi waktu. */
function request<T>(worker: Worker, payload: Record<string, unknown>, timeoutMs: number): Promise<T> {
  const id = nextId++
  return new Promise((resolve, reject) => {
    const done = () => {
      clearTimeout(timer)
      worker.removeEventListener('message', onMessage)
      worker.removeEventListener('error', onError)
    }
    const onMessage = (e: MessageEvent) => {
      if (e.data.id !== id) return
      done()
      e.data.error ? reject(new Error(e.data.error)) : resolve(e.data.result)
    }
    const onError = (e: ErrorEvent) => { done(); reject(new Error(e.message || 'Worker gagal dimuat')) }
    const timer = setTimeout(() => {
      done()
      reject(new TimeoutError(`Waktu eksekusi melebihi ${timeoutMs / 1000} detik (mungkin infinite loop).`))
    }, timeoutMs)
    worker.addEventListener('message', onMessage)
    worker.addEventListener('error', onError)
    worker.postMessage({ ...payload, id })
  })
}

// ---------- Python (worker dipertahankan agar Pyodide tidak dimuat ulang) ----------
let python: { worker: Worker; ready: Promise<void> } | null = null
let pythonQueue: Promise<unknown> = Promise.resolve()

function killPython() {
  python?.worker.terminate()
  python = null
}

function startPython() {
  if (python) return python
  const worker = new PythonWorker()
  const ready = new Promise<void>((resolve, reject) => {
    const fail = (reason: string) => {
      clearTimeout(timer)
      killPython()
      reject(new Error(`Runtime Python gagal dimuat. Periksa koneksi internet ke cdn.jsdelivr.net. (${reason})`))
    }
    const timer = setTimeout(() => fail('timeout'), LOAD_TIMEOUT)
    worker.addEventListener('message', (e) => {
      if (e.data.type === 'ready') { clearTimeout(timer); resolve() }
      if (e.data.type === 'load-error') fail(e.data.error)
    })
    worker.addEventListener('error', e => fail(e.message || 'worker error'))
  })
  python = { worker, ready }
  return python
}

function onPython<T>(payload: Record<string, unknown>, timeoutMs: number, onStatus?: (s: string) => void): Promise<T> {
  const task = pythonQueue.then(async () => {
    onStatus?.('Memuat runtime Python…')
    const { worker, ready } = startPython()
    await ready
    onStatus?.('Menjalankan…')
    try {
      return await request<T>(worker, payload, timeoutMs)
    } catch (e) {
      killPython() // state worker tidak bisa dipercaya setelah timeout/crash
      throw e
    }
  })
  pythonQueue = task.catch(() => {})
  return task
}

// ---------- JavaScript (worker baru tiap eksekusi) ----------
async function onJs<T>(payload: Record<string, unknown>, timeoutMs: number): Promise<T> {
  const worker = new JsWorker()
  try {
    return await request<T>(worker, payload, timeoutMs)
  } finally {
    worker.terminate()
  }
}

export async function runCode(lang: CodeLang, code: string, stdin: string, timeoutMs: number, onStatus?: (s: string) => void): Promise<RunResult> {
  const payload = { type: 'run', code, stdin }
  const start = performance.now()
  try {
    const r = lang === 'python'
      ? await onPython<Omit<RunResult, 'durationMs'>>(payload, timeoutMs, onStatus)
      : await onJs<Omit<RunResult, 'durationMs'>>(payload, timeoutMs)
    return { ...r, durationMs: Math.round(performance.now() - start) }
  } catch (e) {
    return { stdout: '', error: (e as Error).message, durationMs: Math.round(performance.now() - start) }
  }
}

/** Melempar Error bila runtime tidak tersedia; TimeoutError bila kode terlalu lama. */
export function runTests(lang: CodeLang, code: string, fn: string, cases: unknown[][], timeoutMs: number, onStatus?: (s: string) => void): Promise<CaseResult[]> {
  const payload = { type: 'test', code, fn, cases }
  return lang === 'python' ? onPython(payload, timeoutMs, onStatus) : onJs(payload, timeoutMs)
}

// ---------- SQL (satu instance = satu database in-memory) ----------
export class SqlSession {
  private worker: Worker | null = null

  private async send<T>(payload: Record<string, unknown>): Promise<T> {
    this.worker ??= new SqlWorker()
    try {
      return await request<T>(this.worker, { ...payload, seed: sampleSql }, 20_000)
    } catch (e) {
      if (e instanceof TimeoutError) {
        this.dispose()
        throw new Error(`${e.message} Database dikembalikan ke data sampel.`)
      }
      throw e
    }
  }

  exec(sql: string) { return this.send<{ results: SqlResult[]; truncated: boolean }>({ type: 'exec', sql }) }
  schema() { return this.send<TableInfo[]>({ type: 'schema' }) }
  reset() { return this.send<boolean>({ type: 'reset' }) }
  dispose() { this.worker?.terminate(); this.worker = null }
}
