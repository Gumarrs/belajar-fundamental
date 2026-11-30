<script setup lang="ts">
import type { TheoryQuestion } from '~~/types'

// Soal pilihan ganda. Mode ujian: tanpa umpan balik. Dengan `reveal`: tampilkan jawaban benar dan penjelasan.
const props = defineProps<{ question: TheoryQuestion; modelValue?: number; reveal?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [number] }>()

function style(i: number) {
  if (props.reveal) {
    if (i === props.question.answer) return 'anim-pop border-ok bg-green-50'
    if (i === props.modelValue) return 'anim-shake border-red-300 bg-red-50'
    return 'border-line opacity-70'
  }
  return props.modelValue === i ? 'border-brand bg-blue-50' : 'border-line hover:border-brand'
}
</script>

<template>
  <section class="card mx-auto max-w-3xl space-y-3 text-sm">
    <div class="flex flex-wrap items-center gap-2">
      <DifficultyBadge :level="question.difficulty" />
      <span class="badge">{{ question.topic }}</span>
    </div>
    <p class="font-medium">{{ question.question }}</p>
    <pre v-if="question.code" class="code-block">{{ question.code }}</pre>
    <fieldset class="space-y-2" :disabled="reveal">
      <legend class="sr-only">Pilihan jawaban</legend>
      <label
        v-for="(option, i) in question.options" :key="i"
        class="flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors"
        :class="style(i)"
      >
        <input type="radio" class="mt-0.5" :name="question.id" :checked="modelValue === i" @change="emit('update:modelValue', i)">
        <span>{{ option }}</span>
      </label>
    </fieldset>
    <p v-if="reveal" class="anim-rise rounded-lg border-l-4 border-brand bg-slate-50 px-3 py-2">
      <b :class="modelValue === question.answer ? 'text-ok' : 'text-red-600'">
        {{ modelValue === undefined ? 'Tidak dijawab.' : modelValue === question.answer ? 'Benar.' : 'Kurang tepat.' }}
      </b>
      {{ question.explanation }}
    </p>
  </section>
</template>
