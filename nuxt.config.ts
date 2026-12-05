export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Local-first: semua data ada di browser, jadi cukup SPA.
  ssr: false,
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  ui: { colorMode: false },
  // Sertakan ikon yang namanya ditulis di file .ts (navigasi, roadmap).
  icon: { clientBundle: { scan: { globInclude: ['app/**/*.{vue,ts}', 'data/**/*.ts'] } } },
  app: {
    head: {
      title: 'Belajar Bareng Kak Agus',
      htmlAttrs: { lang: 'id' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      // Terapkan tema sebelum halaman tampil supaya tidak berkedip putih saat mode gelap.
      script: [{
        innerHTML: "(function(){try{var t=localStorage.getItem('bbka-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.style.colorScheme=t}catch(e){}})()"
      }]
    }
  },
  fonts: {
    families: [
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 500, 600, 700], global: true },
      { name: 'Bricolage Grotesque', provider: 'google', weights: [600, 700, 800], global: true },
      { name: 'IBM Plex Mono', provider: 'google', weights: [400, 500], global: true },
      { name: 'Caveat', provider: 'google', weights: [600, 700], global: true }
    ]
  },
  vite: {
    worker: { format: 'es' },
    optimizeDeps: { include: ['sql.js', 'dexie', '@xterm/xterm', '@xterm/addon-fit'] }
  }
})
