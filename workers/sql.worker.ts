/// <reference lib="webworker" />
import initSqlJs from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'

const scope = self as unknown as Record<string, any>
const MAX_ROWS = 500
const engine = initSqlJs({ locateFile: () => wasmUrl })
let db: any = null

function exec(sql: string) {
  const results: { columns: string[]; values: unknown[][] }[] = []
  let truncated = false
  for (const stmt of db.iterateStatements(sql)) {
    const columns: string[] = stmt.getColumnNames()
    const values: unknown[][] = []
    while (stmt.step()) {
      if (values.length < MAX_ROWS) values.push(stmt.get())
      else { truncated = true; break }
    }
    if (columns.length) results.push({ columns, values })
  }
  return { results, truncated }
}

function schema() {
  const names: string[] = exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
    .results[0]?.values.map(v => String(v[0])) ?? []
  return names.map((name) => {
    const quoted = `"${name.replaceAll('"', '""')}"`
    const info = exec(`PRAGMA table_info(${quoted})`).results[0]?.values ?? []
    return {
      name,
      rows: Number(exec(`SELECT COUNT(*) FROM ${quoted}`).results[0]!.values[0]![0]),
      columns: info.map(c => ({ name: String(c[1]), type: String(c[2]), pk: Number(c[5]) > 0 }))
    }
  })
}

scope.onmessage = async (event: MessageEvent) => {
  const msg = event.data
  try {
    const SQL = await engine
    if (msg.type === 'reset' || !db) {
      db?.close()
      db = new SQL.Database()
      db.exec(msg.seed)
    }
    const result = msg.type === 'exec' ? exec(msg.sql) : msg.type === 'schema' ? schema() : true
    scope.postMessage({ id: msg.id, result })
  } catch (e: any) {
    scope.postMessage({ id: msg.id, error: String(e?.message ?? e) })
  }
}
