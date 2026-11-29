import { liveQuery } from 'dexie'

/** Ref reaktif dari query Dexie; otomatis diperbarui saat data berubah. */
export function useLive<T>(query: () => Promise<T> | T, initial: T) {
  const value = shallowRef<T>(initial)
  const error = ref<string | null>(null)
  const sub = liveQuery(query).subscribe({
    next: (v) => { value.value = v },
    error: (e) => { error.value = String(e) }
  })
  onScopeDispose(() => sub.unsubscribe())
  return Object.assign(value, { error })
}
