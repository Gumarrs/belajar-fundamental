<script setup lang="ts">
import { db } from '~~/lib/storage/db'
import { logActivity } from '~~/lib/storage/actions'
import { flashcards } from '~~/data/flashcards'
import { nextReview } from '~~/lib/utils/leitner'

const decks = [...new Set(flashcards.map(c => c.deck))]
const deck = ref('')
const flipped = ref(false)
const reviews = useLive(() => db.flashReviews.toArray(), [])
const now = ref(Date.now())
const timer = setInterval(() => { now.value = Date.now() }, 30_000)
onBeforeUnmount(() => clearInterval(timer))

const due = computed(() => {
  const map = new Map(reviews.value.map(r => [r.cardId, r]))
  return flashcards.filter(c => (!deck.value || c.deck === deck.value) && (map.get(c.id)?.due ?? 0) <= now.value)
})
const card = computed(() => due.value[0])
watch(() => card.value?.id, () => { flipped.value = false })

async function answer(remembered: boolean) {
  const c = card.value
  if (!c) return
  const prev = await db.flashReviews.get(c.id)
  now.value = Date.now()
  const next = nextReview(prev?.box ?? 0, remembered, now.value)
  // Yang lupa muncul lagi setelah kartu lain (jeda singkat).
  if (!remembered) next.due = now.value + 60_000
  await db.flashReviews.put({ cardId: c.id, ...next, reviews: (prev?.reviews ?? 0) + 1 })
  await logActivity('flashcard', `Review flashcard ${c.deck}`)
  flipped.value = false
}
const resetDeck = () => db.flashReviews.bulkDelete(flashcards.filter(c => !deck.value || c.deck === deck.value).map(c => c.id))
</script>

<template>
  <div class="mx-auto max-w-xl">
    <PageHeader title="Flashcards" description="Spaced repetition sederhana (Leitner): kartu yang diingat muncul makin jarang.">
      <select v-model="deck" class="input w-44" aria-label="Deck">
        <option value="">Semua deck</option>
        <option v-for="d in decks" :key="d">{{ d }}</option>
      </select>
    </PageHeader>
    <p class="mb-2 text-sm text-muted">{{ due.length }} kartu perlu direview</p>
    <template v-if="card">
      <div :key="card.id" class="anim-rise">
        <button class="flip-scene w-full cursor-pointer" :aria-label="flipped ? 'Tampilkan pertanyaan' : 'Tampilkan jawaban'" @click="flipped = !flipped">
          <div class="flip-card" :class="{ 'is-flipped': flipped }">
            <div class="card flip-face grid min-h-56 place-items-center text-center" :aria-hidden="flipped">
              <div>
                <p class="label mb-3">{{ card.deck }} · Pertanyaan</p>
                <p class="text-lg font-semibold">{{ card.front }}</p>
                <p class="mt-4 text-xs text-muted">Klik untuk membalik</p>
              </div>
            </div>
            <div class="card flip-face flip-back grid min-h-56 place-items-center text-center" :aria-hidden="!flipped">
              <div>
                <p class="label mb-3">{{ card.deck }} · Jawaban</p>
                <p class="text-lg font-semibold">{{ card.back }}</p>
                <p class="mt-4 text-xs text-muted">Klik untuk membalik</p>
              </div>
            </div>
          </div>
        </button>
      </div>
      <div v-if="flipped" class="anim-rise mt-3 grid grid-cols-2 gap-3">
        <button class="btn-danger" @click="answer(false)">Belum ingat</button>
        <button class="btn-primary" @click="answer(true)">Ingat</button>
      </div>
    </template>
    <EmptyState v-else>
      <p>Tidak ada kartu yang perlu direview sekarang.</p>
      <button class="btn mt-3" @click="resetDeck">Ulang dari awal</button>
    </EmptyState>
  </div>
</template>
