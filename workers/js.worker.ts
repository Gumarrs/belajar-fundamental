/// <reference lib="webworker" />
// Menjalankan JavaScript pengguna di luar main thread. Satu worker per eksekusi.
const scope = self as unknown as Record<string, any>
const MAX_OUTPUT = 50_000

let out = ''
let asyncError: string | null = null

function format(value: unknown): string {
  if (typeof value === 'string') return value
  if (value === undefined || typeof value === 'function' || typeof value === 'symbol' || typeof value === 'bigint') return String(value)
  if (value instanceof Error) return `${value.name}: ${value.message}`
  if (value instanceof Map) return `Map ${format([...value])}`
  if (value instanceof Set) return `Set ${format([...value])}`
  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

function print(...args: unknown[]) {
  if (out.length > MAX_OUTPUT) return
  out += args.map(format).join(' ') + '\n'
  if (out.length > MAX_OUTPUT) out += '… output dipotong\n'
}

for (const key of ['log', 'info', 'warn', 'error', 'debug', 'table']) (scope.console as any)[key] = print

// Lacak timer supaya output asynchronous ikut terkumpul sebelum worker selesai.
const realSetTimeout = scope.setTimeout.bind(self)
const realClearTimeout = scope.clearTimeout.bind(self)
const realSetInterval = scope.setInterval.bind(self)
const realClearInterval = scope.clearInterval.bind(self)
const pending = new Set<number>()

function guard(fn: Function, args: unknown[]) {
  try {
    fn(...args)
  } catch (e) {
    asyncError = format(e)
  }
}
scope.setTimeout = (fn: Function, ms?: number, ...args: unknown[]) => {
  const id: number = realSetTimeout(() => { pending.delete(id); guard(fn, args) }, ms)
  pending.add(id)
  return id
}
scope.clearTimeout = (id: number) => { pending.delete(id); realClearTimeout(id) }
scope.setInterval = (fn: Function, ms?: number, ...args: unknown[]) => {
  const id: number = realSetInterval(() => guard(fn, args), ms)
  pending.add(id)
  return id
}
scope.clearInterval = (id: number) => { pending.delete(id); realClearInterval(id) }
scope.addEventListener('unhandledrejection', (e: PromiseRejectionEvent) => {
  e.preventDefault()
  asyncError = `Unhandled rejection: ${format(e.reason)}`
})

const sleep = (ms: number) => new Promise(resolve => realSetTimeout(resolve, ms))
const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor

async function run(code: string, stdin: string) {
  const lines = stdin.split('\n')
  const input = () => lines.shift() ?? ''
  try {
    await new AsyncFunction('input', 'readline', code)(input, input)
    do await sleep(5)
    while (pending.size > 0)
    return { stdout: out, error: asyncError }
  } catch (e) {
    return { stdout: out, error: format(e) }
  }
}

function test(code: string, fn: string, cases: unknown[][]) {
  return cases.map((args) => {
    out = ''
    try {
      // Dievaluasi ulang per kasus agar state global tidak bocor antar test.
      const target = new Function(`${code}\n;return typeof ${fn} === 'function' ? ${fn} : undefined`)()
      if (!target) throw new Error(`Function ${fn} tidak ditemukan`)
      const value = target(...structuredClone(args))
      if (value === undefined) throw new Error('Function tidak mengembalikan nilai (undefined)')
      return { ok: true, value: JSON.parse(JSON.stringify(value)), stdout: out }
    } catch (e) {
      return { ok: false, error: format(e), stdout: out }
    }
  })
}

scope.onmessage = async (event: MessageEvent) => {
  const msg = event.data
  const result = msg.type === 'test' ? test(msg.code, msg.fn, msg.cases) : await run(msg.code, msg.stdin ?? '')
  scope.postMessage({ id: msg.id, result })
}
