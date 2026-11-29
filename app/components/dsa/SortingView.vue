<script setup lang="ts">
import { sortFrames, sortInfo, type SortName } from '~~/lib/algorithms/sorting'
import type { Frame } from '~~/lib/algorithms/types'

const name = ref<SortName>('bubble')
const size = ref(12)
const data = ref<number[]>([])
const custom = ref('')
const { current, index, frames, playing, speed, play, pause, step, load } = useStepper<Frame>()
const info = computed(() => sortInfo[name.value])
const max = computed(() => Math.max(1, ...data.value.map(Math.abs)))

const rebuild = () => load(sortFrames(name.value, data.value), false)
function randomize() {
  data.value = Array.from({ length: size.value }, () => 5 + Math.floor(Math.random() * 95))
  rebuild()
}
function useCustom() {
  const values = custom.value.split(',').map(s => s.trim()).filter(Boolean).map(Number).filter(n => Number.isFinite(n) && n >= 0).slice(0, 30)
  if (!values.length) return
  data.value = values
  rebuild()
}
watch(name, rebuild)
watch(size, randomize)
onMounted(randomize)
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-2">
      <select v-model="name" class="input w-44" aria-label="Algoritma">
        <option v-for="(v, k) in sortInfo" :key="k" :value="k">{{ v.label }}</option>
      </select>
      <label class="flex items-center gap-2 text-sm text-muted">Ukuran {{ size }} <input v-model.number="size" type="range" min="5" max="30"></label>
      <button class="btn" @click="randomize">Acak</button>
      <input v-model="custom" class="input w-48" placeholder="mis. 5,2,9,1" aria-label="Data sendiri" @keyup.enter="useCustom">
      <button class="btn" @click="useCustom">Pakai data</button>
    </div>
    <PlayerControls v-model:speed="speed" :playing="playing" :index="index" :total="frames.length" @play="play" @pause="pause" @step="step" @reset="rebuild" />
    <div class="card">
      <svg viewBox="0 0 600 240" class="w-full" role="img" :aria-label="current?.message">
        <g v-for="(v, i) in current?.values ?? []" :key="i">
          <rect
            :x="i * (600 / current!.values.length) + 2" :y="215 - (Math.abs(v) / max) * 200"
            :width="600 / current!.values.length - 4" :height="(Math.abs(v) / max) * 200" rx="3"
            :fill="current!.active.includes(i) ? '#F59E0B' : current!.done.includes(i) ? '#16A34A' : '#2563EB'"
          />
          <text :x="(i + 0.5) * (600 / current!.values.length)" y="232" text-anchor="middle" font-size="11" fill="#64748B">{{ v }}</text>
        </g>
      </svg>
      <p class="mt-2 text-center text-sm" aria-live="polite">{{ current?.message }}</p>
    </div>
    <div class="card text-sm">
      <b>{{ info.label }}</b> · Best {{ info.best }} · Average {{ info.average }} · Worst {{ info.worst }} · Space {{ info.space }}
    </div>
  </div>
</template>
