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
  <div>
    <PageHeader title="Learning Roadmap" description="Urutan belajar yang disarankan, dari beginner hingga advanced." />
    <section v-for="group in groups" :key="group.name" class="mb-8">
      <h2 v-if="groups.length > 1" class="mb-3 text-lg font-bold">{{ group.name }}</h2>
      <ol class="space-y-3">
        <li v-for="{ course, n } in group.items" :key="course.id">
          <NuxtLink :to="`/learn/${course.id}`" class="card-link">
            <div class="flex gap-4">
              <span class="grid size-9 shrink-0 place-items-center bg-blue-50 text-brand" style="border-radius: 4px">
                <UIcon :name="course.icon" class="size-5" />
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="font-bold">{{ n }}. {{ course.title }}</h3>
                  <span class="badge">{{ course.level }}</span>
                </div>
                <p class="text-sm text-muted">{{ course.description }}</p>
                <div class="mt-3 flex items-center gap-3">
                  <ProgressBar class="flex-1" :percent="courseProgress(course.id).percent" />
                  <span class="text-xs text-muted">{{ courseProgress(course.id).done }}/{{ courseProgress(course.id).total }}</span>
                </div>
              </div>
            </div>
          </NuxtLink>
        </li>
      </ol>
    </section>
  </div>
</template>
