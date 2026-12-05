<script setup lang="ts">
import { courses } from '~~/data/roadmap'
const { courseProgress } = useProgress()

// Kelompokkan per kategori (urutan kemunculan). Course tanpa kategori masuk kategori default.
const DEFAULT_CATEGORY = 'Programming & Engineering'
const groups = computed(() => {
  const map = new Map<string, { course: (typeof courses)[number]; n: number }[]>()
  courses.forEach((course, i) => {
    const key = course.category ?? DEFAULT_CATEGORY
    map.set(key, [...(map.get(key) ?? []), { course, n: i + 1 }])
  })
  return [...map].map(([name, items]) => ({ name, items }))
})
</script>

<template>
  <div class="space-y-10">
    <PageHeader title="Learning Roadmap" description="Urutan belajar yang disarankan, dari dasar sampai lanjut." />
    <section v-for="group in groups" :key="group.name">
      <div class="sec-head"><h2>{{ group.name }}</h2><span class="text-sm text-muted">{{ group.items.length }} course</span></div>
      <ol class="rows">
        <li v-for="{ course, n } in group.items" :key="course.id">
          <NuxtLink :to="`/learn/${course.id}`" class="row-link !items-start !py-3.5">
            <span class="font-display w-6 shrink-0 pt-0.5 text-lg font-bold text-muted">{{ n }}</span>
            <UIcon :name="course.icon" class="mt-1 size-5 shrink-0 text-brand" />
            <span class="min-w-0 flex-1">
              <span class="flex flex-wrap items-baseline gap-x-3">
                <span class="font-semibold">{{ course.title }}</span>
                <span class="badge">{{ course.level }}</span>
              </span>
              <span class="mt-0.5 block text-sm text-muted">{{ course.description }}</span>
              <ProgressBar class="mt-2.5 max-w-xs" :percent="courseProgress(course.id).percent" />
            </span>
            <span class="shrink-0 pt-0.5 text-sm tabular-nums text-muted">{{ courseProgress(course.id).done }}/{{ courseProgress(course.id).total }}</span>
          </NuxtLink>
        </li>
      </ol>
    </section>
  </div>
</template>
