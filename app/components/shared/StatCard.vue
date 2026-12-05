<script setup lang="ts">
const props = defineProps<{ label: string; value: string | number; hint?: string; icon: string }>()

// Angka dihitung naik (count-up). Nilai non-angka ditampilkan apa adanya.
function parse(v: string | number) {
  const m = /^(-?\d+(?:\.\d+)?)(.*)$/.exec(String(v))
  return m ? { n: Number(m[1]), decimals: (m[1]!.split('.')[1] ?? '').length, rest: m[2]! } : null
}

const shown = ref<string>(String(props.value))
let from = 0
let frame = 0

function animate() {
  cancelAnimationFrame(frame)
  const target = parse(props.value)
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (!target || reduced) { shown.value = String(props.value); return }
  const start = performance.now()
  const begin = from
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / 800)
    const eased = 1 - (1 - t) ** 3
    shown.value = (begin + (target.n - begin) * eased).toFixed(target.decimals) + target.rest
    if (t < 1) frame = requestAnimationFrame(tick)
    else from = target.n
  }
  frame = requestAnimationFrame(tick)
}

onMounted(animate)
watch(() => props.value, animate)
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <div class="card">
    <div class="flex items-center justify-between">
      <p class="label">{{ label }}</p>
      <UIcon :name="icon" class="size-4 text-muted" />
    </div>
    <p class="font-display mt-2 text-3xl font-bold tabular-nums">{{ shown }}</p>
    <p v-if="hint" class="text-xs text-muted">{{ hint }}</p>
  </div>
</template>
