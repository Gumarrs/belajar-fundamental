<script setup lang="ts">
const props = defineProps<{ percent: number }>()

// Bar tumbuh dari 0 saat tampil, lalu mengikuti perubahan nilai dengan transisi.
const shown = ref(0)
onMounted(() => requestAnimationFrame(() => requestAnimationFrame(() => { shown.value = props.percent })))
watch(() => props.percent, (p) => { shown.value = p })
</script>

<template>
  <div class="h-1.5 overflow-hidden bg-slate-200" style="border-radius: 2px" role="progressbar" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100">
    <div class="progress-fill h-full" :class="percent === 100 ? 'bg-ok' : 'bg-brand'" :style="{ width: shown + '%' }" />
  </div>
</template>
