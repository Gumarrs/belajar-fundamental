<script setup lang="ts">
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <div class="min-h-screen lg:pl-[17rem]">
    <aside class="side-panel fixed bottom-3 left-3 top-3 z-40 hidden w-64 rounded-3xl lg:block">
      <AppSidebar />
    </aside>
    <div v-if="open" class="fixed inset-0 z-50 lg:hidden">
      <div class="anim-fade absolute inset-0 bg-slate-900/50" @click="open = false" />
      <aside class="side-panel anim-slide-in relative m-3 h-[calc(100%-1.5rem)] w-64 rounded-3xl">
        <AppSidebar />
      </aside>
    </div>
    <AppHeader @menu="open = true" />
    <main class="mx-auto max-w-[88rem] px-4 pb-8 md:px-6">
      <slot />
    </main>
  </div>
</template>
