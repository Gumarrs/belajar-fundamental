<script setup lang="ts">
import { useTheme } from '~/composables/useTheme'

const { isDark, toggle } = useTheme()
</script>

<template>
  <button
    type="button"
    class="glass theme-toggle relative flex size-11 items-center justify-center rounded-full"
    :aria-label="isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'"
    :title="isDark ? 'Mode terang' : 'Mode gelap'"
    @click="toggle"
  >
    <UIcon name="i-lucide-moon" class="theme-icon size-[18px]" :class="{ 'theme-icon--off': isDark }" />
    <UIcon name="i-lucide-sun" class="theme-icon absolute size-[18px] text-amber-400" :class="{ 'theme-icon--off': !isDark }" />
  </button>
</template>
