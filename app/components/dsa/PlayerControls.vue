<script setup lang="ts">
defineProps<{ playing: boolean; index: number; total: number }>()
const speed = defineModel<number>('speed', { required: true })
defineEmits<{ play: []; pause: []; step: [number]; reset: [] }>()
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <button v-if="playing" class="btn" @click="$emit('pause')"><UIcon name="i-lucide-pause" class="size-4" /> Pause</button>
    <button v-else class="btn-primary" :disabled="total < 2" @click="$emit('play')"><UIcon name="i-lucide-play" class="size-4" /> Play</button>
    <button class="btn" :disabled="index <= 0" aria-label="Langkah sebelumnya" @click="$emit('pause'); $emit('step', -1)"><UIcon name="i-lucide-step-back" class="size-4" /></button>
    <button class="btn" :disabled="index >= total - 1" @click="$emit('pause'); $emit('step', 1)">Step <UIcon name="i-lucide-step-forward" class="size-4" /></button>
    <button class="btn" @click="$emit('reset')"><UIcon name="i-lucide-rotate-ccw" class="size-4" /> Reset</button>
    <label class="ml-auto flex items-center gap-2 text-sm text-muted">Speed <input v-model.number="speed" type="range" min="1" max="10"></label>
    <span class="text-xs text-muted">{{ total ? index + 1 : 0 }}/{{ total }}</span>
  </div>
</template>
