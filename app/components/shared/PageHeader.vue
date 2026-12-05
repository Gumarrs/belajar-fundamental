<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>

<template>
  <div class="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
    <div>
      <h1 class="text-3xl">{{ title }}</h1>
      <p v-if="description" class="mt-1.5 max-w-xl text-[15px] text-muted">{{ description }}</p>
    </div>
    <div class="flex flex-wrap gap-2"><slot /></div>
  </div>
</template>
