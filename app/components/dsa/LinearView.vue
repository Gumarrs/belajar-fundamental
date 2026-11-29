<script setup lang="ts">
import { buildHeap, heapPop, heapPush, insertAt, linearSearch, removeAt } from '~~/lib/algorithms/structures'
import type { Frame } from '~~/lib/algorithms/types'

export type LinearKind = 'array' | 'dynamic' | 'linked' | 'stack' | 'queue' | 'tree' | 'heap'
const props = defineProps<{ kind: LinearKind }>()

const info: Record<LinearKind, string> = {
  array: 'Akses O(1) · Search O(n) · Insert/Delete O(n). Kapasitas tetap 10.',
  dynamic: 'Akses O(1) · Append O(1) amortized · Insert di tengah O(n). Kapasitas berlipat dua saat penuh.',
  linked: 'Search O(n) · Insert/Delete di head O(1) · pada posisi lain O(n).',
  stack: 'Push, Pop, Peek O(1) · Search O(n). LIFO: puncak di kanan.',
  queue: 'Enqueue, Dequeue O(1) · Search O(n). FIFO: depan di kiri.',
  tree: 'Binary tree level-order. Search dan insert O(n).',
  heap: 'Min-heap: Push dan Pop O(log n) · Peek O(1) · Search O(n).'
}

const value = ref(42)
const position = ref(0)
const capacity = ref(10)
const data = ref<number[]>([])
const { current, index, frames, playing, speed, play, pause, step, load } = useStepper<Frame>()

const indexed = computed(() => ['array', 'dynamic', 'linked'].includes(props.kind))
const isTree = computed(() => props.kind === 'tree' || props.kind === 'heap')
const shown = computed(() => current.value?.values ?? data.value)
const addLabel = computed(() => ({ stack: 'Push', queue: 'Enqueue' } as Record<string, string>)[props.kind] ?? 'Add')
const removeLabel = computed(() => ({ stack: 'Pop', queue: 'Dequeue', heap: 'Pop min' } as Record<string, string>)[props.kind] ?? 'Remove')

function apply(result: Frame[], mutates = true) {
  if (mutates) data.value = [...result.at(-1)!.values]
  load(result)
}
function note(message: string) {
  load([{ values: [...data.value], active: [], done: [], message }], false)
}
function reset() {
  const initial = [12, 7, 25, 3, 18]
  data.value = props.kind === 'heap' ? buildHeap(initial) : initial
  capacity.value = props.kind === 'array' ? 10 : 5
  note('Data awal')
}
function grow() {
  if (data.value.length >= 15) { note('Batas visualisasi 15 elemen'); return false }
  if (data.value.length >= capacity.value) {
    if (props.kind === 'array') { note('Static array penuh'); return false }
    if (props.kind === 'dynamic') capacity.value *= 2
  }
  return true
}
const valid = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n)

function add() {
  if (!valid(value.value) || !grow()) return
  apply(props.kind === 'heap' ? heapPush(data.value, value.value) : insertAt(data.value, data.value.length, value.value))
}
function insert() {
  if (!valid(value.value) || !valid(position.value) || !grow()) return
  apply(insertAt(data.value, position.value, value.value))
}
function remove() {
  if (!data.value.length) return note('Struktur kosong')
  if (props.kind === 'heap') return apply(heapPop(data.value))
  const at = props.kind === 'queue' ? 0 : indexed.value ? position.value : data.value.length - 1
  apply(removeAt(data.value, at))
}
function search() {
  if (valid(value.value)) apply(linearSearch(data.value, value.value), false)
}

watch(() => props.kind, reset)
onMounted(reset)

const color = (i: number) => current.value?.active.includes(i) ? '#FEF3C7' : current.value?.done.includes(i) ? '#DCFCE7' : '#FFFFFF'
const treePos = (i: number) => {
  const depth = Math.floor(Math.log2(i + 1))
  const slot = i - (2 ** depth - 1)
  return { x: (600 / 2 ** depth) * (slot + 0.5), y: 28 + depth * 58 }
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-2">
      <label class="text-sm text-muted">Nilai <input v-model.number="value" type="number" class="input w-24"></label>
      <label v-if="indexed" class="text-sm text-muted">Indeks <input v-model.number="position" type="number" min="0" class="input w-20"></label>
      <button class="btn" @click="add">{{ addLabel }}</button>
      <button v-if="indexed" class="btn" @click="insert">Insert</button>
      <button class="btn" @click="remove">{{ removeLabel }}</button>
      <button class="btn" @click="search">Search</button>
    </div>
    <PlayerControls v-model:speed="speed" :playing="playing" :index="index" :total="frames.length" @play="play" @pause="pause" @step="step" @reset="reset" />
    <div class="card overflow-x-auto">
      <svg v-if="isTree" viewBox="0 0 600 240" class="w-full min-w-[480px]" role="img" :aria-label="current?.message">
        <template v-for="(_, i) in shown" :key="'e' + i">
          <line v-if="i > 0" :x1="treePos(i).x" :y1="treePos(i).y" :x2="treePos((i - 1) >> 1).x" :y2="treePos((i - 1) >> 1).y" stroke="#CBD5E1" />
        </template>
        <g v-for="(v, i) in shown" :key="i">
          <circle :cx="treePos(i).x" :cy="treePos(i).y" r="17" :fill="color(i)" stroke="#2563EB" />
          <text :x="treePos(i).x" :y="treePos(i).y + 4" text-anchor="middle" font-size="12">{{ v }}</text>
        </g>
      </svg>
      <svg v-else :viewBox="`0 0 ${Math.max(600, Math.max(shown.length, kind === 'array' ? 10 : 0) * 70 + 20)} 100`" class="w-full min-w-[480px]" role="img" :aria-label="current?.message">
        <template v-if="kind === 'array' || kind === 'dynamic'">
          <rect v-for="i in capacity" :key="'c' + i" :x="10 + (i - 1) * 70" y="30" width="60" height="40" rx="6" fill="none" stroke="#CBD5E1" stroke-dasharray="4" />
        </template>
        <g v-for="(v, i) in shown" :key="i">
          <rect :x="10 + i * 70" y="30" width="60" height="40" rx="6" :fill="color(i)" stroke="#2563EB" />
          <text :x="40 + i * 70" y="55" text-anchor="middle" font-size="14">{{ v }}</text>
          <text :x="40 + i * 70" y="88" text-anchor="middle" font-size="11" fill="#64748B">{{ i }}</text>
          <text v-if="kind === 'linked'" :x="75 + i * 70" y="55" text-anchor="middle" font-size="12" fill="#2563EB">→</text>
          <text v-if="kind === 'stack' && i === shown.length - 1" :x="40 + i * 70" y="20" text-anchor="middle" font-size="11" fill="#2563EB">top</text>
          <text v-if="kind === 'queue' && i === 0" x="40" y="20" text-anchor="middle" font-size="11" fill="#2563EB">front</text>
          <text v-if="kind === 'linked' && i === 0" x="40" y="20" text-anchor="middle" font-size="11" fill="#2563EB">head</text>
        </g>
      </svg>
      <p class="mt-2 text-center text-sm" aria-live="polite">{{ current?.message }}</p>
    </div>
    <p class="card text-sm">{{ info[kind] }}</p>
  </div>
</template>
