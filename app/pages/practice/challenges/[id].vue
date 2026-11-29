<script setup lang="ts">
import { challengeMap, sqlChallenges } from '~~/data/challenges'

definePageMeta({ key: route => route.path })
const id = String(useRoute().params.id)
const coding = challengeMap.get(id)
const sql = sqlChallenges.find(s => s.id === id)
if (!coding && !sql) throw createError({ statusCode: 404, message: 'Soal tidak ditemukan', fatal: true })
</script>

<template>
  <div>
    <PageHeader :title="(coding ?? sql)!.title">
      <NuxtLink to="/practice/challenges" class="btn"><UIcon name="i-lucide-arrow-left" class="size-4" /> Semua soal</NuxtLink>
    </PageHeader>
    <ChallengeWorkspace v-if="coding" :challenge="coding" />
    <SqlChallengeWorkspace v-else :challenge="sql!" />
  </div>
</template>
