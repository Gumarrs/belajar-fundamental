export function dateKey(ts: number = Date.now()): string {
  const d = new Date(ts)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function formatDateTime(ts: number): string {
  return new Date(ts).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
}

/** Jumlah hari berturut-turut yang punya aktivitas (hari ini boleh belum ada). */
export function streak(days: Set<string>, now: number = Date.now()): number {
  const d = new Date(now)
  if (!days.has(dateKey(d.getTime()))) d.setDate(d.getDate() - 1)
  let n = 0
  while (days.has(dateKey(d.getTime()))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

export function hashString(s: string): number {
  let h = 0
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h
}
