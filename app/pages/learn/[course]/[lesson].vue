<script setup lang="ts">
import { courses, allLessonsInOrder } from '~~/data/roadmap'
import { lessonMap } from '~~/data/lessons'
import { db } from '~~/lib/storage/db'
import { toggleBookmark, toggleLesson } from '~~/lib/storage/actions'

definePageMeta({ key: route => route.path })
const route = useRoute()
const courseId = String(route.params.course)
const topicId = String(route.params.lesson)
const course = courses.find(c => c.id === courseId)
const courseModule = course?.modules.find(m => m.topics.some(t => t.id === topicId))
const topic = courseModule?.topics.find(t => t.id === topicId)
if (!course || !courseModule || !topic) throw createError({ statusCode: 404, message: 'Materi tidak ditemukan', fatal: true })

const id = `${courseId}/${topicId}`
const lesson = lessonMap.get(id)
const order = courses.flatMap(c => c.modules.flatMap(m => m.topics.map(t => `${c.id}/${t.id}`)))
const nextId = order.slice(order.indexOf(id) + 1).find(x => lessonMap.has(x))
const next = allLessonsInOrder.find(l => l.id === nextId)

// Explanation boleh terdiri dari beberapa paragraf (dipisah baris kosong).
const paragraphs = (lesson?.explanation ?? '').split(/\n{2,}/).map(t => t.trim()).filter(Boolean)

const { completed } = useProgress()
const bookmarked = useLive(async () => !!(await db.bookmarks.get(id)), false)
</script>

<template>
  <article class="mx-auto max-w-3xl space-y-5">
    <nav class="text-sm text-muted" aria-label="Breadcrumb">
      <NuxtLink :to="`/learn/${courseId}`" class="text-brand">{{ course!.title }}</NuxtLink> / {{ courseModule!.title }}
    </nav>
    <PageHeader :title="topic!.title">
      <template v-if="lesson">
        <button class="btn" :aria-pressed="bookmarked" @click="toggleBookmark(id, courseId)">
          <UIcon :name="bookmarked ? 'i-lucide-bookmark-check' : 'i-lucide-bookmark'" class="size-4" />
          {{ bookmarked ? 'Tersimpan' : 'Bookmark' }}
        </button>
        <button :class="completed.has(id) ? 'btn text-ok' : 'btn-primary'" @click="toggleLesson(id, courseId, lesson.title)">
          <UIcon :key="String(completed.has(id))" name="i-lucide-check" class="size-4" :class="completed.has(id) ? 'anim-pop' : ''" /> {{ completed.has(id) ? 'Selesai (batalkan)' : 'Tandai selesai' }}
        </button>
      </template>
    </PageHeader>

    <EmptyState v-if="!lesson">
      <p class="font-semibold text-ink">Segera hadir</p>
      <p class="mt-1">Materi untuk topik ini belum ditulis. Strukturnya sudah ada di roadmap; tambahkan di content/{{ courseId }}/ dengan id <code>{{ topicId }}</code>.</p>
    </EmptyState>

    <template v-else>
      <section class="card space-y-3">
        <div><p class="label">Definition</p><p class="mt-1">{{ lesson.definition }}</p></div>
        <div>
          <p class="label">Explanation</p>
          <div class="mt-1 space-y-3 text-sm leading-relaxed">
            <template v-for="(para, i) in paragraphs" :key="i">
              <h3 v-if="para.startsWith('## ')" class="pt-3 text-base font-semibold">{{ para.slice(3) }}</h3>
              <p
                v-else
                class="whitespace-pre-wrap"
                :class="[
                  /^(Contoh|Analogi)/.test(para) && 'rounded-lg border-l-4 border-brand bg-slate-50 px-3 py-2',
                  /^(Hati-hati|Ingat|Tips)/.test(para) && 'rounded-lg border-l-4 border-amber-500 bg-amber-50 px-3 py-2',
                  /\n {2,}/.test(para) && 'overflow-x-auto font-mono text-[13px]'
                ]"
              >{{ para }}</p>
            </template>
          </div>
        </div>
      </section>
      <CodeSamples title="Syntax" illustrative :samples="lesson.syntax" />
      <CodeSamples title="Code Example" :samples="lesson.example" />
      <CodeSamples title="Practical Example" :samples="lesson.practical" />
      <section class="card">
        <h2 class="mb-2 font-bold">Common Mistakes</h2>
        <ul class="list-disc space-y-1 pl-5 text-sm"><li v-for="m in lesson.mistakes" :key="m">{{ m }}</li></ul>
      </section>
      <section class="card space-y-3">
        <h2 class="font-bold">Exercise</h2>
        <p class="text-sm">{{ lesson.exercise }}</p>
        <details>
          <summary class="cursor-pointer text-sm font-medium text-brand">Lihat contoh solusi</summary>
          <CodeSamples class="mt-3" title="Solusi" :samples="lesson.solution" />
        </details>
      </section>
      <LessonQuiz :lesson-id="id" :title="lesson.title" :questions="lesson.quiz" />
      <section class="card"><h2 class="mb-1 font-bold">Summary</h2><p class="text-sm">{{ lesson.summary }}</p></section>
    </template>

    <div class="flex justify-between gap-3">
      <NuxtLink :to="`/learn/${courseId}`" class="btn">Daftar materi</NuxtLink>
      <NuxtLink v-if="next" :to="`/learn/${next.id}`" class="btn-primary">Next: {{ next.title }} <UIcon name="i-lucide-arrow-right" class="size-4" /></NuxtLink>
    </div>
  </article>
</template>
