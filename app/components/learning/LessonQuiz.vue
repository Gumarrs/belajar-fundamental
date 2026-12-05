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
  <section>
    <h2 class="sec-title mb-4">Quiz</h2>
    <fieldset v-for="(q, i) in questions" :key="i" class="mb-4" :disabled="submitted">
      <legend class="mb-2 text-[15px] font-semibold">{{ q.question }}</legend>
      <label
        v-for="(option, o) in q.options" :key="o"
        class="opt mb-1.5"
        :class="submitted && o === q.answer ? 'anim-pop opt-ok' : submitted && picked[i] === o ? 'anim-shake opt-bad' : ''"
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
