<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number; message?: string } }>()
const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="grid min-h-screen place-items-center p-6 text-center">
    <div class="card max-w-md">
      <p class="label">Error {{ props.error.statusCode }}</p>
      <p class="mt-2">{{ props.error.message }}</p>
      <button class="btn-primary mt-4" @click="goHome">Kembali ke Dashboard</button>
    </div>
  </div>
</template>
