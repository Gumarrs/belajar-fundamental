<script setup lang="ts">
import { navGroups } from '~/composables/useNavigation'

const route = useRoute()
function active(to: string) {
  if (to === '/' || to === '/learn') return route.path === to
  return route.path === to || route.path.startsWith(to + '/')
}
</script>

<template>
  <div class="flex h-full flex-col">
    <NuxtLink to="/" class="flex h-14 shrink-0 items-center gap-2 border-b border-line px-4 font-bold">
      <img src="/favicon.svg" alt="" class="logo-mark size-7">
      <span class="leading-tight">Belajar Bareng<br><span class="text-brand">Kak Agus</span></span>
    </NuxtLink>
    <nav class="flex-1 overflow-y-auto px-3 py-3" aria-label="Navigasi utama">
      <div v-for="group in navGroups" :key="group.title" class="mb-4">
        <p v-if="group.title" class="label mb-1 px-2">{{ group.title }}</p>
        <NuxtLink
          v-for="item in group.items"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm"
          :class="active(item.to) ? 'bg-blue-50 font-semibold text-brand' : 'text-muted hover:bg-slate-50 hover:text-ink'"
        >
          <UIcon :name="item.icon" class="size-4 shrink-0" />
          {{ item.label }}
        </NuxtLink>
      </div>
    </nav>
  </div>
</template>
