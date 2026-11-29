<script setup lang="ts">
defineProps<{ label: string; value: string | number; hint?: string; icon: string }>()
</script>

<template>
  <div class="card">
    <div class="flex items-center justify-between">
      <p class="label">{{ label }}</p>
      <UIcon :name="icon" class="size-4 text-muted" />
    </div>
    <p class="mt-2 text-2xl font-bold">{{ value }}</p>
    <p v-if="hint" class="text-xs text-muted">{{ hint }}</p>
  </div>
</template>
