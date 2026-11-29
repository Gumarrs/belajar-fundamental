<script setup lang="ts">
import { challenges, sqlChallenges } from '~~/data/challenges'

const { solved, attempts } = useProgress()
const level = ref('')
const category = ref('')
const search = ref('')

const all = [...challenges, ...sqlChallenges.map(s => ({ ...s, category: 'SQL' }))]
const categories = [...new Set(all.map(c => c.category))].sort()
const filtered = computed(() => all.filter(c =>
  (!level.value || c.difficulty === level.value)
  && (!category.value || c.category === category.value)
  && c.title.toLowerCase().includes(search.value.toLowerCase())))
const tried = computed(() => new Set(attempts.value.map(a => a.challengeId)))
</script>

<template>
  <div>
    <PageHeader title="Coding Challenges" :description="`${all.length} soal dengan test case nyata. ${solved.size} sudah Accepted.`" />
    <div class="mb-4 grid gap-2 sm:grid-cols-3">
      <input v-model="search" class="input" placeholder="Cari soal…" aria-label="Cari soal">
      <select v-model="level" class="input" aria-label="Tingkat">
        <option value="">Semua tingkat</option>
        <option v-for="l in ['Beginner', 'Easy', 'Medium', 'Hard']" :key="l">{{ l }}</option>
      </select>
      <select v-model="category" class="input" aria-label="Kategori">
        <option value="">Semua kategori</option>
        <option v-for="c in categories" :key="c">{{ c }}</option>
      </select>
    </div>
    <EmptyState v-if="!filtered.length">Tidak ada soal yang cocok.</EmptyState>
    <ul v-else class="card divide-y divide-line !py-1">
      <li v-for="c in filtered" :key="c.id">
        <NuxtLink :to="`/practice/challenges/${c.id}`" class="flex items-center gap-3 py-2.5 text-sm hover:text-brand">
          <UIcon
            :name="solved.has(c.id) ? 'i-lucide-circle-check' : tried.has(c.id) ? 'i-lucide-circle-dot' : 'i-lucide-circle'"
            class="size-4 shrink-0" :class="solved.has(c.id) ? 'text-ok' : 'text-muted'"
          />
          <span class="flex-1 font-medium">{{ c.title }}</span>
          <span class="badge hidden sm:inline-flex">{{ c.category }}</span>
          <DifficultyBadge :level="c.difficulty" />
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
