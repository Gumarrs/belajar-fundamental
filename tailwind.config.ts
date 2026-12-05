// Tailwind v4 memakai konfigurasi CSS-first (lihat app/assets/css/main.css).
// File ini dimuat lewat direktif @config untuk ekstensi tambahan.
import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{vue,ts}', './data/**/*.ts', './lib/**/*.ts'],
  theme: {
    extend: {
      colors: {
        // Nilai aktual ada di app/assets/css/main.css (:root dan html.dark) supaya bisa ganti tema.
        brand: 'var(--c-brand)',
        canvas: 'var(--c-canvas)',
        surface: 'var(--c-surface)',
        ink: 'var(--c-ink)',
        muted: 'var(--c-muted)',
        line: 'var(--c-line)',
        ok: 'var(--c-ok)',
        mark: 'var(--c-mark)',
        danger: 'var(--c-red)'
      }
    }
  }
} satisfies Config
