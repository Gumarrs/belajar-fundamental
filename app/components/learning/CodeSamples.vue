<script setup lang="ts">
import type { CodeSample, Language } from '~~/types'
defineProps<{ title: string; samples: CodeSample[]; illustrative?: boolean }>()
const { openInPlayground } = usePlayground()
const names: Record<string, string> = { python: 'Python', javascript: 'JavaScript', sql: 'SQL', text: 'Pseudocode' }
</script>

<template>
  <section v-if="samples.length">
    <h2 class="sec-title mb-3">{{ title }}</h2>
    <div v-for="(sample, i) in samples" :key="i" class="mb-3">
      <div class="mb-1 flex items-center justify-between">
        <span class="label font-mono">{{ names[sample.lang] ?? sample.lang }}</span>
        <button v-if="!illustrative && sample.lang !== 'text'" class="btn !py-0.5 text-xs" @click="openInPlayground(sample.lang as Language, sample.code)">Coba di Playground</button>
      </div>
      <pre class="code-block">{{ sample.code }}</pre>
    </div>
  </section>
</template>
