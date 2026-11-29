import type { Language } from '~~/types'

/** Kode yang dikirim dari halaman lain ke playground. */
export function usePlayground() {
  const seed = useState<{ language: Language; code: string } | null>('playground-seed', () => null)
  function openInPlayground(language: Language, code: string) {
    seed.value = { language, code }
    return navigateTo(language === 'sql' ? '/practice/sql' : '/practice/playground')
  }
  return { seed, openInPlayground }
}
