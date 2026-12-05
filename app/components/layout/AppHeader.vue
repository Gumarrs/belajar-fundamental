<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { streak } from '~~/lib/utils/date'

defineEmits<{ menu: [] }>()
const days = useLive(async () => new Set((await db.activity.toArray()).map(a => a.date)), new Set<string>())
</script>

<template>
  <header class="sticky top-0 z-30 flex h-[4.5rem] items-center gap-3 border-b border-line bg-canvas px-4 md:px-8">
    <button class="btn !px-2.5 lg:hidden" aria-label="Buka menu" @click="$emit('menu')">
      <UIcon name="i-lucide-menu" class="size-5" />
    </button>
    <GlobalSearch />
    <div class="ml-auto flex items-center gap-4 text-sm">
      <span class="hidden items-center gap-1.5 font-medium sm:inline-flex" title="Hari beruntun belajar">
        <UIcon name="i-lucide-flame" class="size-4 text-danger" /> {{ streak(days) }} hari beruntun
      </span>
      <ThemeToggle />
    </div>
  </header>
</template>
