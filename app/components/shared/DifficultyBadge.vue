<script setup lang="ts">
import type { Difficulty } from '~~/types'
defineProps<{ level: Difficulty }>()
const styles: Record<Difficulty, string> = {
  Beginner: 'text-muted', Easy: 'text-green-700', Medium: 'text-amber-700', Hard: 'text-danger'
}
</script>

<template>
  <span class="badge font-semibold" :class="styles[level]">{{ level }}</span>
</template>
