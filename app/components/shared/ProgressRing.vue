<script setup lang="ts">
const props = withDefaults(defineProps<{ percent: number; size?: number; stroke?: number }>(), { size: 128, stroke: 12 })

const r = computed(() => (props.size - props.stroke) / 2)
const circ = computed(() => 2 * Math.PI * r.value)

// Cincin terisi dari 0 saat tampil.
const shown = ref(0)
onMounted(() => requestAnimationFrame(() => requestAnimationFrame(() => { shown.value = props.percent })))
watch(() => props.percent, (p) => { shown.value = p })
</script>

<template>
  <div class="relative" :style="{ width: size + 'px', height: size + 'px' }" role="progressbar" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="-rotate-90">
      <circle :cx="size / 2" :cy="size / 2" :r="r" fill="none" stroke="rgb(255 255 255 / .14)" :stroke-width="stroke" />
      <circle
        :cx="size / 2" :cy="size / 2" :r="r" fill="none" stroke="#38BDF8" :stroke-width="stroke" stroke-linecap="round"
        :stroke-dasharray="circ" :stroke-dashoffset="circ * (1 - shown / 100)"
        class="ring-fill"
      />
    </svg>
    <div class="absolute inset-0 flex items-center justify-center text-3xl font-extrabold tabular-nums text-white">{{ percent }}%</div>
  </div>
</template>
