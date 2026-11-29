<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { logActivity } from '~~/lib/storage/actions'
import type { QuizQuestion } from '~~/types'

const props = defineProps<{ lessonId: string; title: string; questions: QuizQuestion[] }>()
const picked = ref<(number | undefined)[]>([])
const submitted = ref(false)
const score = computed(() => props.questions.filter((q, i) => picked.value[i] === q.answer).length)
const perfect = computed(() => submitted.value && score.value === props.questions.length)
const ready = computed(() => props.questions.every((_, i) => picked.value[i] !== undefined))

async function submit() {
  submitted.value = true
  await db.quizResults.add({ lessonId: props.lessonId, score: score.value, total: props.questions.length, createdAt: Date.now() })
  await logActivity('quiz', `Quiz ${props.title}: ${score.value}/${props.questions.length}`)
}
function retry() {
  picked.value = []
  submitted.value = false
}
</script>

<template>
  <section class="card">
    <h2 class="mb-3 font-bold">Quiz</h2>
    <fieldset v-for="(q, i) in questions" :key="i" class="mb-4" :disabled="submitted">
      <legend class="mb-2 text-sm font-medium">{{ q.question }}</legend>
      <label
        v-for="(option, o) in q.options" :key="o"
        class="mb-1.5 flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
        :class="[
          submitted && o === q.answer ? 'anim-pop border-ok bg-green-50' : submitted && picked[i] === o ? 'anim-shake border-red-300 bg-red-50' : 'border-line',
          !submitted && 'hover:border-brand has-[:checked]:border-brand has-[:checked]:bg-blue-50'
        ]"
      >
        <input v-model="picked[i]" type="radio" :name="`${lessonId}-${i}`" :value="o">
        <span class="font-mono text-[13px]">{{ option }}</span>
      </label>
      <p v-if="submitted" class="text-sm text-muted">{{ q.explanation }}</p>
    </fieldset>
    <button v-if="!submitted" class="btn-primary" :disabled="!ready" @click="submit">Periksa jawaban</button>
    <div v-else class="flex items-center gap-3">
      <b :class="perfect ? 'anim-pop' : ''">Skor {{ score }}/{{ questions.length }}</b>
      <UIcon v-if="perfect" name="i-lucide-party-popper" class="anim-pop size-5 text-ok" />
      <button class="btn" @click="retry">Ulangi</button>
    </div>
  </section>
</template>
