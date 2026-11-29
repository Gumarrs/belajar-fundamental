<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { challengeMap, sqlChallenges } from '~~/data/challenges'
import { formatDateTime } from '~~/lib/utils/date'

const tab = ref<'runs' | 'attempts'>('runs')
const runs = useLive(() => db.codeHistory.orderBy('createdAt').reverse().toArray(), [])
const attempts = useLive(() => db.attempts.orderBy('createdAt').reverse().limit(100).toArray(), [])
const { openInPlayground } = usePlayground()
const title = (id: string) => challengeMap.get(id)?.title ?? sqlChallenges.find(s => s.id === id)?.title ?? id
const clearRuns = () => window.confirm('Hapus seluruh riwayat kode?') && db.codeHistory.clear()
</script>

<template>
  <div>
    <PageHeader title="Coding History" description="Maksimal 100 eksekusi playground terakhir disimpan.">
      <button :class="tab === 'runs' ? 'btn-primary' : 'btn'" @click="tab = 'runs'">Playground</button>
      <button :class="tab === 'attempts' ? 'btn-primary' : 'btn'" @click="tab = 'attempts'">Challenge attempts</button>
      <button v-if="tab === 'runs' && runs.length" class="btn-danger" @click="clearRuns">Bersihkan</button>
    </PageHeader>
    <template v-if="tab === 'runs'">
      <EmptyState v-if="!runs.length">Belum ada riwayat.</EmptyState>
      <details v-for="r in runs" :key="r.id" class="card mb-2 !p-3">
        <summary class="flex cursor-pointer items-center gap-2 text-sm">
          <span class="badge">{{ r.language }}</span>
          <span :class="r.ok ? 'text-ok' : 'text-red-600'">{{ r.ok ? 'sukses' : 'error' }}</span>
          <span class="ml-auto text-xs text-muted">{{ formatDateTime(r.createdAt) }}</span>
        </summary>
        <pre class="code-block mt-2">{{ r.code }}</pre>
        <button class="btn mt-2 text-xs" @click="openInPlayground(r.language, r.code)">Buka di Playground</button>
      </details>
    </template>
    <template v-else>
      <EmptyState v-if="!attempts.length">Belum ada percobaan soal.</EmptyState>
      <details v-for="a in attempts" :key="a.id" class="card mb-2 !p-3">
        <summary class="flex cursor-pointer flex-wrap items-center gap-2 text-sm">
          <b>{{ title(a.challengeId) }}</b>
          <span class="badge">{{ a.language }}</span>
          <span :class="a.verdict === 'Accepted' ? 'text-ok' : 'text-red-600'">{{ a.verdict }} ({{ a.passed }}/{{ a.total }})</span>
          <span class="ml-auto text-xs text-muted">{{ formatDateTime(a.createdAt) }}</span>
        </summary>
        <pre class="code-block mt-2">{{ a.code }}</pre>
        <NuxtLink :to="`/practice/challenges/${a.challengeId}`" class="btn mt-2 text-xs">Buka soal</NuxtLink>
      </details>
    </template>
  </div>
</template>
