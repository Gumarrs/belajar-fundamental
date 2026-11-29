<script setup lang="ts">
import { useSettings } from '~/composables/useSettings'
import { navGroups } from '~/composables/useNavigation'
import { db } from '~~/lib/storage/db'
import { streak } from '~~/lib/utils/date'

defineEmits<{ menu: [] }>()
const route = useRoute()
const settings = useSettings()
const days = useLive(async () => new Set((await db.activity.toArray()).map(a => a.date)), new Set<string>())
const title = computed(() => {
  const items = navGroups.flatMap(g => g.items)
  const match = items
    .filter(i => i.to === route.path || (i.to !== '/' && route.path.startsWith(i.to + '/')))
    .sort((a, b) => b.to.length - a.to.length)[0]
  return match?.label ?? 'Belajar Bareng Kak Agus'
})
</script>

<template>
  <header class="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-surface px-4 md:px-6">
    <button class="btn lg:hidden" aria-label="Buka menu" @click="$emit('menu')">
      <UIcon name="i-lucide-menu" class="size-4" />
    </button>
    <p class="font-semibold">{{ title }}</p>
    <div class="ml-auto flex items-center gap-3 text-sm text-muted">
      <ThemeToggle />
      <span class="badge gap-1"><UIcon name="i-lucide-flame" class="anim-flame size-3.5" /> {{ streak(days) }} hari</span>
      <NuxtLink to="/settings" class="hidden font-medium text-ink sm:inline">{{ settings.name }}</NuxtLink>
    </div>
  </header>
</template>
