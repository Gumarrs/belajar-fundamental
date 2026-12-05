<script setup lang="ts">
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <div class="min-h-screen lg:pl-60">
    <aside class="side fixed inset-y-0 left-0 z-40 hidden w-60 lg:block">
      <AppSidebar />
    </aside>
    <div v-if="open" class="fixed inset-0 z-50 lg:hidden">
      <div class="anim-fade absolute inset-0 bg-black/45" @click="open = false" />
      <aside class="side anim-slide-in relative h-full w-64">
        <AppSidebar />
      </aside>
    </div>
    <AppHeader @menu="open = true" />
    <main class="mx-auto max-w-[80rem] px-4 pb-12 pt-6 md:px-8">
      <slot />
    </main>
  </div>
</template>
