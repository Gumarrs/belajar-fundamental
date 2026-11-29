<script setup lang="ts">
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <div class="min-h-screen lg:pl-60">
    <aside class="fixed inset-y-0 left-0 z-40 hidden w-60 border-r border-line bg-surface lg:block">
      <AppSidebar />
    </aside>
    <div v-if="open" class="fixed inset-0 z-50 lg:hidden">
      <div class="anim-fade absolute inset-0 bg-slate-900/40" @click="open = false" />
      <aside class="anim-slide-in relative h-full w-64 bg-surface">
        <AppSidebar />
      </aside>
    </div>
    <AppHeader @menu="open = true" />
    <main class="mx-auto max-w-6xl p-4 md:p-6">
      <slot />
    </main>
  </div>
</template>
