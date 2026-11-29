import { useLive } from './useLive'
import { db } from '~~/lib/storage/db'
import { defaultSettings, type UserSettings } from '~~/lib/utils/settings'

export function useSettings() {
  const rows = useLive(() => db.settings.toArray(), [])
  return computed<UserSettings>(() => ({
    ...defaultSettings,
    ...Object.fromEntries(rows.value.map(r => [r.key, r.value]))
  }))
}
