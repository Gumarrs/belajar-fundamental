<script setup lang="ts">
import type { Difficulty } from '~~/types'
defineProps<{ level: Difficulty }>()
const styles: Record<Difficulty, string> = {
  Beginner: 'text-slate-600', Easy: 'text-green-700', Medium: 'text-amber-700', Hard: 'text-red-700'
}
</script>

<template>
  <span class="badge" :class="styles[level]">{{ level }}</span>
</template>
