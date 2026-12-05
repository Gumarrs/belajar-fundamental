<script setup lang="ts">
const tabs = [
  { id: 'array', label: 'Array' }, { id: 'dynamic', label: 'Dynamic Array' }, { id: 'linked', label: 'Linked List' },
  { id: 'stack', label: 'Stack' }, { id: 'queue', label: 'Queue' }, { id: 'sorting', label: 'Sorting' },
  { id: 'tree', label: 'Binary Tree' }, { id: 'bst', label: 'BST' }, { id: 'heap', label: 'Heap' }, { id: 'graph', label: 'Graph' }
] as const
const tab = ref<(typeof tabs)[number]['id']>('array')
const linear = computed(() => ['sorting', 'bst', 'graph'].includes(tab.value) ? null : tab.value as 'array')
</script>

<template>
  <div>
    <PageHeader title="Visualisasi DSA" description="Jalankan operasi, lalu telusuri langkahnya satu per satu." />
    <div class="mb-4 flex gap-1.5 overflow-x-auto pb-1">
      <button v-for="t in tabs" :key="t.id" :class="tab === t.id ? 'btn-primary' : 'btn'" class="shrink-0" @click="tab = t.id">{{ t.label }}</button>
    </div>
    <SortingView v-if="tab === 'sorting'" />
    <BstView v-else-if="tab === 'bst'" />
    <GraphView v-else-if="tab === 'graph'" />
    <LinearView v-else :kind="linear!" />
  </div>
</template>
