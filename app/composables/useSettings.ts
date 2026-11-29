import { db } from '~~/lib/storage/db'

export interface UserSettings { name: string; fontSize: number; timeoutSec: number }
export const defaultSettings: UserSettings = { name: 'Developer', fontSize: 14, timeoutSec: 8 }

export function useSettings() {
  const rows = useLive(() => db.settings.toArray(), [])
  return computed<UserSettings>(() => ({
    ...defaultSettings,
    ...Object.fromEntries(rows.value.map(r => [r.key, r.value]))
  }))
}
