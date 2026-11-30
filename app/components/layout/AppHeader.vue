<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { streak } from '~~/lib/utils/date'

defineEmits<{ menu: [] }>()
const days = useLive(async () => new Set((await db.activity.toArray()).map(a => a.date)), new Set<string>())
</script>

<template>
  <header class="sticky top-0 z-30 flex items-center gap-3 px-4 py-4 md:px-6">
    <button class="glass flex size-11 shrink-0 items-center justify-center rounded-full lg:hidden" aria-label="Buka menu" @click="$emit('menu')">
      <UIcon name="i-lucide-menu" class="size-5" />
    </button>
    <GlobalSearch />
    <div class="ml-auto flex items-center gap-2 text-sm">
      <span class="glass hidden h-11 items-center gap-1.5 rounded-full px-4 font-semibold sm:inline-flex" title="Hari beruntun belajar">
        <UIcon name="i-lucide-flame" class="anim-flame size-4 text-orange-500" /> {{ streak(days) }} hari
      </span>
      <ThemeToggle />
    </div>
  </header>
</template>
