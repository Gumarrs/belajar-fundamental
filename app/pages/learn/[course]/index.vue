<script setup lang="ts">
import { courses } from '~~/data/roadmap'
import { lessonMap } from '~~/data/lessons'

definePageMeta({ key: route => route.path })
const course = courses.find(c => c.id === useRoute().params.course)
if (!course) throw createError({ statusCode: 404, message: 'Course tidak ditemukan', fatal: true })
const { completed, courseProgress } = useProgress()
</script>

<template>
  <div v-if="course">
    <PageHeader :title="course.title" :description="course.description">
      <NuxtLink v-if="course.id === 'problem-solving'" to="/practice/challenges" class="btn-primary">Latihan Logic dan Interview</NuxtLink>
    </PageHeader>
    <div class="card mb-4 flex items-center gap-3">
      <ProgressBar class="flex-1" :percent="courseProgress(course.id).percent" />
      <span class="text-sm font-medium">{{ courseProgress(course.id).percent }}%</span>
    </div>
    <section v-for="(module, m) in course.modules" :key="module.title" class="card mb-3">
      <p class="label">Module {{ m + 1 }}</p>
      <h2 class="mb-2 font-bold">{{ module.title }}</h2>
      <ul class="divide-y divide-line">
        <li v-for="topic in module.topics" :key="topic.id">
          <NuxtLink :to="`/learn/${course.id}/${topic.id}`" class="flex items-center gap-3 py-2 text-sm hover:text-brand">
            <UIcon
              :name="completed.has(`${course.id}/${topic.id}`) ? 'i-lucide-circle-check' : 'i-lucide-circle'"
              class="size-4 shrink-0" :class="completed.has(`${course.id}/${topic.id}`) ? 'text-ok' : 'text-muted'"
            />
            <span class="flex-1">{{ topic.title }}</span>
            <span v-if="!lessonMap.has(`${course.id}/${topic.id}`)" class="badge">Segera hadir</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>
