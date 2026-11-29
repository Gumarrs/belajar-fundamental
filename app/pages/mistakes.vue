<script setup lang="ts">
import { db, type Mistake } from '~~/lib/storage/db'
import { formatDateTime } from '~~/lib/utils/date'

const empty = () => ({ title: '', problem: '', fix: '', tag: '' })
const form = reactive(empty())
const editing = ref<number | null>(null)
const items = useLive(() => db.mistakes.orderBy('createdAt').reverse().toArray(), [])

async function save() {
  if (!form.title.trim()) return
  const data = { ...form }
  if (editing.value) await db.mistakes.update(editing.value, data)
  else await db.mistakes.add({ ...data, resolved: false, createdAt: Date.now() })
  cancel()
}
function edit(m: Mistake) {
  editing.value = m.id!
  Object.assign(form, { title: m.title, problem: m.problem, fix: m.fix, tag: m.tag })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function cancel() {
  editing.value = null
  Object.assign(form, empty())
}
async function remove(id: number) {
  if (!window.confirm('Hapus catatan ini?')) return
  await db.mistakes.delete(id)
  if (editing.value === id) cancel()
}
</script>

<template>
  <div>
    <PageHeader title="Mistake Notebook" description="Catat kesalahan dan cara memperbaikinya agar tidak terulang." />
    <form class="card mb-4 grid gap-2" @submit.prevent="save">
      <div class="grid gap-2 sm:grid-cols-3">
        <input v-model="form.title" class="input sm:col-span-2" placeholder="Judul kesalahan" aria-label="Judul" required>
        <input v-model="form.tag" class="input" placeholder="Tag (mis. Array)" aria-label="Tag">
      </div>
      <textarea v-model="form.problem" class="input" rows="2" placeholder="Apa yang salah?" aria-label="Masalah" />
      <textarea v-model="form.fix" class="input" rows="2" placeholder="Bagaimana memperbaikinya?" aria-label="Perbaikan" />
      <div class="flex gap-2">
        <button type="submit" class="btn-primary">{{ editing ? 'Simpan perubahan' : 'Tambah catatan' }}</button>
        <button v-if="editing" type="button" class="btn" @click="cancel">Batal</button>
      </div>
    </form>
    <EmptyState v-if="!items.length">Belum ada catatan.</EmptyState>
    <article v-for="m in items" :key="m.id" class="card mb-3 text-sm">
      <div class="flex flex-wrap items-center gap-2">
        <h2 class="font-bold" :class="{ 'text-muted line-through': m.resolved }">{{ m.title }}</h2>
        <span v-if="m.tag" class="badge">{{ m.tag }}</span>
        <span class="ml-auto text-xs text-muted">{{ formatDateTime(m.createdAt) }}</span>
      </div>
      <p v-if="m.problem" class="mt-2 whitespace-pre-wrap">{{ m.problem }}</p>
      <p v-if="m.fix" class="mt-2 whitespace-pre-wrap"><b>Perbaikan:</b> {{ m.fix }}</p>
      <div class="mt-3 flex gap-2">
        <button class="btn text-xs" @click="db.mistakes.update(m.id!, { resolved: !m.resolved })">{{ m.resolved ? 'Buka lagi' : 'Sudah paham' }}</button>
        <button class="btn text-xs" @click="edit(m)">Edit</button>
        <button class="btn-danger text-xs" @click="remove(m.id!)">Hapus</button>
      </div>
    </article>
  </div>
</template>
