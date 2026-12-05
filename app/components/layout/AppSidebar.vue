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
  <div class="flex h-full flex-col">
    <NuxtLink to="/" class="block shrink-0 border-b border-line px-5 pb-4 pt-5">
      <span class="font-display text-[19px] font-extrabold leading-none tracking-tight">Belajar Bareng</span>
      <span class="font-hand -mt-0.5 block text-[22px] leading-none text-brand">Kak Agus</span>
    </NuxtLink>

    <nav class="side-scroll flex-1 overflow-y-auto px-3 py-3" aria-label="Navigasi utama">
      <div v-for="group in navGroups" :key="group.title" class="mb-2">
        <p v-if="group.title" class="mb-1 mt-4 px-3 text-xs font-semibold text-muted">{{ group.title }}</p>
        <NuxtLink
          v-for="item in group.items"
          :key="item.to"
          :to="item.to"
          class="nav-item"
          :class="{ 'is-active': active(item.to) }"
          :aria-current="active(item.to) ? 'page' : undefined"
        >
          <UIcon :name="item.icon" class="size-[17px] shrink-0" />
          <span class="nav-text">{{ item.label }}</span>
        </NuxtLink>
      </div>
    </nav>

    <p class="font-hand mx-5 mb-3 text-xl leading-snug text-muted">Salah itu bagian dari belajar. Yang penting dicoba lagi.</p>

    <NuxtLink to="/settings" class="flex items-center gap-3 border-t border-line px-5 py-3 hover:bg-slate-50">
      <span class="flex size-8 shrink-0 items-center justify-center bg-mark text-sm font-bold text-[color:var(--c-mark-ink)]" style="border-radius: 4px">
        {{ (settings.name || '?').trim().charAt(0).toUpperCase() }}
      </span>
      <span class="min-w-0 leading-tight">
        <span class="block truncate text-sm font-semibold">{{ settings.name }}</span>
        <span class="block text-xs text-muted">Pengaturan</span>
      </span>
    </NuxtLink>
  </div>
</template>
