<script setup lang="ts">
import { bstInsert, bstLayout, bstPath, bstRemove, type BstNode } from '~~/lib/algorithms/bst'

const value = ref(42)
const tree = shallowRef<BstNode>()
const message = ref('')
const { current, index, frames, playing, speed, play, pause, step, load } = useStepper<number>()
const nodes = computed(() => bstLayout(tree.value))
const visited = computed(() => new Set(frames.value.slice(0, index.value + 1)))
const width = computed(() => Math.max(600, nodes.value.length * 46))
const height = computed(() => Math.max(240, (Math.max(0, ...nodes.value.map(n => n.y)) + 1) * 55 + 20))
const px = (x: number) => (x + 0.5) * (width.value / Math.max(nodes.value.length, 1))
const py = (y: number) => 28 + y * 55

function reset() {
  tree.value = [50, 30, 70, 20, 40, 60, 80].reduce<BstNode | undefined>(bstInsert, undefined)
  message.value = 'Data awal'
  load([], false)
}
function run(action: 'insert' | 'remove' | 'search') {
  const v = value.value
  if (typeof v !== 'number' || !Number.isFinite(v)) return
  if (action === 'insert') {
    if (nodes.value.length >= 25) { message.value = 'Batas visualisasi 25 node'; return }
    tree.value = bstInsert(tree.value, v)
  }
  const path = bstPath(tree.value, v)
  const found = path.at(-1) === v
  if (action === 'remove') tree.value = bstRemove(tree.value, v)
  message.value = action === 'insert' ? `Insert ${v}`
    : action === 'remove' ? (found ? `${v} dihapus` : `${v} tidak ada`)
    : (found ? `${v} ditemukan` : `${v} tidak ditemukan`) + ` setelah ${path.length} node`
  load(action === 'remove' ? [] : path)
}
onMounted(reset)
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-2">
      <label class="text-sm text-muted">Nilai <input v-model.number="value" type="number" class="input w-24"></label>
      <button class="btn" @click="run('insert')">Insert</button>
      <button class="btn" @click="run('remove')">Remove</button>
      <button class="btn" @click="run('search')">Search</button>
    </div>
    <PlayerControls v-model:speed="speed" :playing="playing" :index="index" :total="frames.length" @play="play" @pause="pause" @step="step" @reset="reset" />
    <div class="card overflow-x-auto">
      <svg :viewBox="`0 0 ${width} ${height}`" class="w-full min-w-[480px]" role="img" :aria-label="message">
        <template v-for="n in nodes" :key="'e' + n.value">
          <line v-if="n.parent" :x1="px(n.x)" :y1="py(n.y)" :x2="px(n.parent.x)" :y2="py(n.parent.y)" stroke="#CBD5E1" />
        </template>
        <g v-for="n in nodes" :key="n.value">
          <circle :cx="px(n.x)" :cy="py(n.y)" r="17" :fill="current === n.value ? '#FEF3C7' : visited.has(n.value) ? '#DBEAFE' : '#FFFFFF'" stroke="#2563EB" />
          <text :x="px(n.x)" :y="py(n.y) + 4" text-anchor="middle" font-size="12">{{ n.value }}</text>
        </g>
      </svg>
      <p class="mt-2 text-center text-sm" aria-live="polite">{{ message }}</p>
    </div>
    <p class="card text-sm">Search, Insert, Delete: rata-rata O(log n), terburuk O(n) bila tree miring.</p>
  </div>
</template>
