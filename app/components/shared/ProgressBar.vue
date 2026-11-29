<script setup lang="ts">
defineProps<{ percent: number }>()
</script>

<template>
  <div class="h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100">
    <div class="h-full rounded-full" :class="percent === 100 ? 'bg-ok' : 'bg-brand'" :style="{ width: percent + '%' }" />
  </div>
</template>
