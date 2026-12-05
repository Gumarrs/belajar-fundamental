<script setup lang="ts">
import { courses } from '~~/data/roadmap'
import { lessonMap } from '~~/data/lessons'

definePageMeta({ key: route => route.path })
const course = courses.find(c => c.id === useRoute().params.course)
if (!course) throw createError({ statusCode: 404, message: 'Course tidak ditemukan', fatal: true })
const { completed, courseProgress } = useProgress()
</script>

<template>
  <div v-if="course" class="space-y-8">
    <PageHeader :title="course.title" :description="course.description">
      <NuxtLink v-if="course.id === 'problem-solving'" to="/practice/challenges" class="btn-primary">Latihan Logic dan Interview</NuxtLink>
    </PageHeader>
    <div class="-mt-3 flex items-center gap-3">
      <ProgressBar class="max-w-sm flex-1" :percent="courseProgress(course.id).percent" />
      <span class="text-sm font-semibold tabular-nums">{{ courseProgress(course.id).percent }}%</span>
    </div>
    <section v-for="(module, m) in course.modules" :key="module.title">
      <div class="sec-head">
        <h2>{{ module.title }}</h2>
        <span class="text-sm text-muted">Bab {{ m + 1 }}</span>
      </div>
      <ul class="rows">
        <li v-for="topic in module.topics" :key="topic.id">
          <NuxtLink :to="`/learn/${course.id}/${topic.id}`" class="row-link text-sm">
            <UIcon
              :name="completed.has(`${course.id}/${topic.id}`) ? 'i-lucide-circle-check' : 'i-lucide-circle'"
              class="size-4 shrink-0" :class="completed.has(`${course.id}/${topic.id}`) ? 'text-ok' : 'text-muted'"
            />
            <span class="flex-1 font-medium">{{ topic.title }}</span>
            <span v-if="!lessonMap.has(`${course.id}/${topic.id}`)" class="badge">Segera hadir</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>
