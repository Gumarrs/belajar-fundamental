<script setup lang="ts">
import { useSettings } from '~/composables/useSettings'
import { setSetting } from '~~/lib/storage/actions'
import { exportBackup, importBackup, resetAll } from '~~/lib/storage/backup'
import { dateKey } from '~~/lib/utils/date'

const settings = useSettings()
const message = ref('')
const failed = ref(false)

function report(text: string, isError = false) {
  message.value = text
  failed.value = isError
}
function update(key: 'name' | 'fontSize' | 'timeoutSec', event: Event) {
  const raw = (event.target as HTMLInputElement).value
  if (key === 'name') return setSetting(key, raw.trim() || 'Developer')
  const [min, max] = key === 'fontSize' ? [11, 22] : [2, 60]
  const value = Math.min(max!, Math.max(min!, Number(raw) || min!))
  ;(event.target as HTMLInputElement).value = String(value)
  return setSetting(key, value)
}
async function download() {
  const url = URL.createObjectURL(new Blob([await exportBackup()], { type: 'application/json' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `belajar-bareng-kak-agus-backup-${dateKey()}.json` })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  report('Backup diunduh.')
}
async function upload(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file || !window.confirm('Import akan mengganti seluruh data lokal. Lanjutkan?')) return
  try {
    await importBackup(await file.text())
    report('Data berhasil dipulihkan.')
  } catch (e) {
    report(`Import gagal: ${(e as Error).message}`, true)
  }
}
async function wipe() {
  if (!window.confirm('Hapus SEMUA progress, catatan, dan riwayat? Tindakan ini tidak bisa dibatalkan.')) return
  await resetAll()
  report('Semua data lokal dihapus.')
}
</script>

<template>
  <div class="mx-auto max-w-xl space-y-4">
    <PageHeader title="Pengaturan" description="Semua data tersimpan di browser ini (IndexedDB)." />
    <section class="card space-y-3 text-sm">
      <label class="block">Nama<input class="input mt-1" :value="settings.name" @change="update('name', $event)"></label>
      <label class="block">Ukuran font editor<input type="number" min="11" max="22" class="input mt-1" :value="settings.fontSize" @change="update('fontSize', $event)"></label>
      <label class="block">Batas waktu eksekusi (detik)<input type="number" min="2" max="60" class="input mt-1" :value="settings.timeoutSec" @change="update('timeoutSec', $event)"></label>
    </section>
    <section class="card space-y-3">
      <h2 class="sub-title">Cadangan data</h2>
      <div class="flex flex-wrap gap-2">
        <button class="btn-primary" @click="download"><UIcon name="i-lucide-download" class="size-4" /> Ekspor JSON</button>
        <label class="btn"><UIcon name="i-lucide-upload" class="size-4" /> Impor JSON<input type="file" accept="application/json,.json" class="sr-only" @change="upload"></label>
        <button class="btn-danger" @click="wipe">Reset semua data</button>
      </div>
      <p v-if="message" class="text-sm" :class="failed ? 'text-danger' : 'text-ok'" aria-live="polite">{{ message }}</p>
    </section>
  </div>
</template>
