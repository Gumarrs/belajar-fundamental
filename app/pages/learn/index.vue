<script setup lang="ts">
import { courses } from '~~/data/roadmap'
const { courseProgress } = useProgress()
</script>

<template>
  <div>
    <PageHeader title="Learning Roadmap" description="Urutan belajar yang disarankan, dari beginner hingga advanced." />
    <ol class="space-y-3">
      <li v-for="(course, i) in courses" :key="course.id">
        <NuxtLink :to="`/learn/${course.id}`" class="card-link">
          <div class="flex gap-4">
            <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-brand">
              <UIcon :name="course.icon" class="size-5" />
            </span>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="font-bold">{{ i + 1 }}. {{ course.title }}</h2>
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
  </div>
</template>
