<script setup lang="ts">
import type { SqlResult } from '~~/types'
defineProps<{ results: SqlResult[] }>()
</script>

<template>
  <div class="space-y-3">
    <div v-for="(result, i) in results" :key="i" class="overflow-hidden rounded-lg border border-line bg-surface">
      <div class="max-h-80 overflow-auto">
        <table class="table">
          <thead><tr><th v-for="(col, c) in result.columns" :key="c">{{ col }}</th></tr></thead>
          <tbody>
            <tr v-for="(row, r) in result.values" :key="r">
              <td v-for="(cell, c) in row" :key="c" :class="{ 'text-muted italic': cell === null }">{{ cell === null ? 'NULL' : cell }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="px-3 py-1 text-xs text-muted">{{ result.values.length }} baris</p>
    </div>
  </div>
</template>
