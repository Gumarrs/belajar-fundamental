import { db } from './db'

const APP = 'codepath-academy'

export async function exportBackup(): Promise<string> {
  const data: Record<string, unknown[]> = {}
  for (const table of db.tables) data[table.name] = await table.toArray()
  return JSON.stringify({ app: APP, version: 1, exportedAt: new Date().toISOString(), data }, null, 2)
}

/** Mengganti seluruh data lokal dengan isi backup (atomik: gagal = tidak ada perubahan). */
export async function importBackup(json: string) {
  const parsed = JSON.parse(json)
  if (parsed?.app !== APP || parsed?.version !== 1 || typeof parsed.data !== 'object') {
    throw new Error('File ini bukan backup Belajar Bareng Kak Agus yang valid.')
  }
  for (const table of db.tables) {
    const rows = parsed.data[table.name]
    if (rows !== undefined && !Array.isArray(rows)) throw new Error(`Data tabel ${table.name} rusak.`)
  }
  await db.transaction('rw', db.tables, async () => {
    for (const table of db.tables) {
      await table.clear()
      await table.bulkPut(parsed.data[table.name] ?? [])
    }
  })
}

export async function resetAll() {
  await db.transaction('rw', db.tables, async () => {
    for (const table of db.tables) await table.clear()
  })
}
