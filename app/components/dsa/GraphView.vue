<script setup lang="ts">
import { traverse, type Graph } from '~~/lib/algorithms/graph'

const graph = ref<Graph>({})
const from = ref(0)
const to = ref(1)
const message = ref('')
const { current, index, frames, playing, speed, play, pause, step, load } = useStepper<number>()
const ids = computed(() => Object.keys(graph.value).map(Number))
const edges = computed(() => ids.value.flatMap(a => graph.value[a]!.filter(b => a < b).map(b => [a, b] as const)))
const visited = computed(() => new Set(frames.value.slice(0, index.value + 1)))
const pos = (id: number) => {
  const angle = (ids.value.indexOf(id) / ids.value.length) * Math.PI * 2 - Math.PI / 2
  return { x: 300 + Math.cos(angle) * 220, y: 140 + Math.sin(angle) * 110 }
}

function reset() {
  graph.value = { 0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2, 4], 4: [3, 5], 5: [4] }
  message.value = 'Graph tak berarah. Pilih node awal lalu jalankan BFS atau DFS.'
  load([], false)
}
function search(mode: 'bfs' | 'dfs') {
  const order = traverse(graph.value, from.value, mode)
  message.value = `${mode.toUpperCase()}: ${order.join(' → ')}`
  load(order)
}
function addNode() {
  if (ids.value.length >= 12) return
  const id = ids.value.length ? Math.max(...ids.value) + 1 : 0
  graph.value = { ...graph.value, [id]: [] }
  load([], false)
}
function addEdge() {
  const a = from.value, b = to.value
  if (a === b || !(a in graph.value) || !(b in graph.value)) return
  graph.value = { ...graph.value, [a]: [...new Set([...graph.value[a]!, b])], [b]: [...new Set([...graph.value[b]!, a])] }
  load([], false)
}
function removeNode() {
  if (!(from.value in graph.value)) return
  graph.value = Object.fromEntries(ids.value.filter(i => i !== from.value).map(i => [i, graph.value[i]!.filter(n => n !== from.value)]))
  from.value = ids.value[0] ?? 0
  load([], false)
}
onMounted(reset)
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-2 text-sm text-muted">
      <label>Node A <select v-model.number="from" class="input w-20"><option v-for="i in ids" :key="i" :value="i">{{ i }}</option></select></label>
      <label>Node B <select v-model.number="to" class="input w-20"><option v-for="i in ids" :key="i" :value="i">{{ i }}</option></select></label>
      <button class="btn" @click="addNode">Add node</button>
      <button class="btn" @click="addEdge">Insert edge A–B</button>
      <button class="btn" @click="removeNode">Remove A</button>
      <button class="btn" @click="search('bfs')">BFS dari A</button>
      <button class="btn" @click="search('dfs')">DFS dari A</button>
    </div>
    <PlayerControls v-model:speed="speed" :playing="playing" :index="index" :total="frames.length" @play="play" @pause="pause" @step="step" @reset="reset" />
    <div class="card">
      <svg viewBox="0 0 600 280" class="w-full" role="img" :aria-label="message">
        <line v-for="[a, b] in edges" :key="`${a}-${b}`" :x1="pos(a).x" :y1="pos(a).y" :x2="pos(b).x" :y2="pos(b).y" stroke="#CBD5E1" stroke-width="2" />
        <g v-for="i in ids" :key="i">
          <circle :cx="pos(i).x" :cy="pos(i).y" r="19" :fill="current === i ? '#FEF3C7' : visited.has(i) ? '#DCFCE7' : '#FFFFFF'" stroke="#2563EB" stroke-width="1.5" />
          <text :x="pos(i).x" :y="pos(i).y + 5" text-anchor="middle" font-size="13">{{ i }}</text>
        </g>
      </svg>
      <p class="mt-2 text-center text-sm" aria-live="polite">{{ message }}</p>
    </div>
    <p class="card text-sm">Adjacency list: memori O(V + E). BFS dan DFS: O(V + E).</p>
  </div>
</template>
