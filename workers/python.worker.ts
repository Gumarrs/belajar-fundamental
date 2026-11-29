/// <reference lib="webworker" />
import { harness } from './py-harness'

// Pyodide diunduh dari CDN saat pertama dipakai (butuh internet).
const BASE = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'
const scope = self as unknown as Record<string, any>

async function load() {
  const { loadPyodide } = await import(/* @vite-ignore */ `${BASE}pyodide.mjs`)
  const py = await loadPyodide({ indexURL: BASE })
  py.runPython(harness)
  return py
}

const ready = load()
ready.then(
  () => scope.postMessage({ type: 'ready' }),
  (e) => scope.postMessage({ type: 'load-error', error: String(e?.message ?? e) })
)

scope.onmessage = async (event: MessageEvent) => {
  const msg = event.data
  const py = await ready
  let call
  try {
    call = py.globals.get(msg.type === 'test' ? 'run_tests' : 'run_code')
    const json = msg.type === 'test'
      ? call(msg.code, msg.fn, JSON.stringify(msg.cases))
      : call(msg.code, msg.stdin ?? '')
    scope.postMessage({ id: msg.id, result: JSON.parse(json) })
  } catch (e: any) {
    scope.postMessage({ id: msg.id, error: String(e?.message ?? e) })
  } finally {
    call?.destroy()
  }
}
