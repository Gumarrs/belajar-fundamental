// Sinkronkan tema saat aplikasi dimulai, dan ikuti perubahan tema sistem
// selama pengguna belum memilih tema sendiri.
export default defineNuxtPlugin(() => {
  const { theme } = useTheme()
  applyTheme(theme.value)

  const media = window.matchMedia?.('(prefers-color-scheme: dark)')
  media?.addEventListener('change', (e) => {
    let chosen = false
    try { chosen = !!localStorage.getItem('bbka-theme') } catch { /* abaikan */ }
    if (chosen) return
    theme.value = e.matches ? 'dark' : 'light'
    applyTheme(theme.value, true)
  })
})
