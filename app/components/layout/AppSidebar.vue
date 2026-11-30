<script setup lang="ts">
import { navGroups } from '~/composables/useNavigation'
import { useSettings } from '~/composables/useSettings'

const route = useRoute()
const settings = useSettings()
function active(to: string) {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(to + '/')
}
</script>

<template>
  <div class="flex h-full flex-col text-slate-200">
    <NuxtLink to="/" class="flex shrink-0 items-center gap-3 px-5 pb-4 pt-5">
      <span class="logo-mark flex size-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/40">
        <UIcon name="i-lucide-code-xml" class="size-6 text-white" />
      </span>
      <span class="text-[15px] font-bold leading-tight text-white">Belajar Bareng<br>Kak Agus</span>
    </NuxtLink>

    <nav class="side-scroll flex-1 overflow-y-auto px-3 py-2" aria-label="Navigasi utama">
      <div v-for="group in navGroups" :key="group.title" class="mb-3">
        <p v-if="group.title" class="mb-1 mt-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{{ group.title }}</p>
        <NuxtLink
          v-for="item in group.items"
          :key="item.to"
          :to="item.to"
          class="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm"
          :class="active(item.to)
            ? 'bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/30'
            : 'text-slate-300 hover:bg-white/10 hover:text-white'"
        >
          <UIcon :name="item.icon" class="size-[18px] shrink-0" />
          {{ item.label }}
        </NuxtLink>
      </div>
    </nav>

    <div class="mx-3 mb-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-sm">
      <p class="flex items-center gap-2 font-semibold text-sky-300"><UIcon name="i-lucide-rocket" class="size-4" /> Terus semangat belajarnya!</p>
      <p class="mt-1 text-xs text-slate-300">Kamu pasti bisa.</p>
    </div>

    <NuxtLink to="/settings" class="mx-3 mb-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2.5 hover:bg-white/10">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">
        {{ (settings.name || '?').trim().charAt(0).toUpperCase() }}
      </span>
      <span class="min-w-0 leading-tight">
        <span class="block truncate text-sm font-semibold text-white">{{ settings.name }}</span>
        <span class="block text-xs text-slate-400">Learner</span>
      </span>
    </NuxtLink>
  </div>
</template>
