export type Theme = 'light' | 'dark'

const KEY = 'bbka-theme'

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'dark' || v === 'light' ? v : null
  } catch {
    return null
  }
}

function systemTheme(): Theme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Pasang tema ke <html>. `animate` memberi transisi halus saat berganti tema. */
export function applyTheme(theme: Theme, animate = false) {
  const root = document.documentElement
  if (animate) {
    root.classList.add('theme-transition')
    setTimeout(() => root.classList.remove('theme-transition'), 450)
  }
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
}

/** Tema terang/gelap. Pilihan disimpan di localStorage; default mengikuti sistem. */
export function useTheme() {
  const theme = useState<Theme>('theme', () => (import.meta.client ? (stored() ?? systemTheme()) : 'light'))

  function set(next: Theme) {
    theme.value = next
    try { localStorage.setItem(KEY, next) } catch { /* mode privat: abaikan */ }
    applyTheme(next, true)
  }
  const toggle = () => set(theme.value === 'dark' ? 'light' : 'dark')

  return { theme, isDark: computed(() => theme.value === 'dark'), set, toggle }
}
