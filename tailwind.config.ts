// Tailwind v4 memakai konfigurasi CSS-first (lihat app/assets/css/main.css).
// File ini dimuat lewat direktif @config untuk ekstensi tambahan.
import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{vue,ts}', './data/**/*.ts', './lib/**/*.ts'],
  theme: {
    extend: {
      colors: {
        brand: '#2563EB',
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        ink: '#0F172A',
        muted: '#64748B',
        line: '#E2E8F0',
        ok: '#16A34A'
      }
    }
  }
} satisfies Config
