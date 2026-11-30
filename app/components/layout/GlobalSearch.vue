<script setup lang="ts">
import { allLessonsInOrder } from '~~/data/roadmap'
import { challenges } from '~~/data/challenges'
import { navGroups } from '~/composables/useNavigation'

const query = ref('')
const focused = ref(false)
const input = ref<HTMLInputElement | null>(null)
const router = useRouter()

const pages = navGroups.flatMap(g => g.items).map(i => ({ label: i.label, to: i.to, icon: i.icon, type: 'Halaman' }))
const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  const hit = (s: string) => s.toLowerCase().includes(q)
  return [
    ...pages.filter(p => hit(p.label)),
    ...allLessonsInOrder.filter(l => hit(l.title)).map(l => ({ label: l.title, to: `/learn/${l.id}`, icon: 'i-lucide-book-open', type: 'Materi' })),
    ...challenges.filter(c => hit(c.title)).map(c => ({ label: c.title, to: `/practice/challenges/${c.id}`, icon: 'i-lucide-swords', type: 'Latihan' }))
  ].slice(0, 8)
})

function go(to: string) {
  query.value = ''
  focused.value = false
  input.value?.blur()
  router.push(to)
}

function onBlur() {
  setTimeout(() => { focused.value = false }, 150)
}

function onKey(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    input.value?.focus()
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="relative w-full max-w-md">
    <UIcon name="i-lucide-search" class="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
    <input
      ref="input"
      v-model="query"
      type="search"
      class="glass h-11 w-full rounded-full pl-11 pr-20 text-sm outline-none placeholder:text-muted focus:ring-2 focus:ring-blue-500/40"
      placeholder="Cari materi, topik, atau latihan..."
      aria-label="Cari"
      @focus="focused = true"
      @blur="onBlur"
      @keydown.enter="results[0] && go(results[0].to)"
      @keydown.esc="input?.blur()"
    >
    <kbd class="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-muted sm:block">Ctrl + K</kbd>

    <ul v-if="focused && query.trim()" class="glass absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl p-1.5 shadow-xl">
      <li v-if="!results.length" class="px-3 py-2 text-sm text-muted">Tidak ada hasil untuk "{{ query }}".</li>
      <li v-for="r in results" :key="r.type + r.to">
        <button type="button" class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-blue-50" @mousedown.prevent="go(r.to)">
          <UIcon :name="r.icon" class="size-4 shrink-0 text-brand" />
          <span class="flex-1 truncate">{{ r.label }}</span>
          <span class="text-xs text-muted">{{ r.type }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>
