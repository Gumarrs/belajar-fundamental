/** Memutar daftar frame: play, pause, step, dan pengaturan kecepatan. */
export function useStepper<T>() {
  const frames = shallowRef<T[]>([])
  const index = ref(0)
  const playing = ref(false)
  const speed = ref(5)
  let timer: ReturnType<typeof setInterval> | undefined

  const current = computed(() => frames.value[index.value])
  const atEnd = computed(() => index.value >= frames.value.length - 1)

  function pause() {
    clearInterval(timer)
    playing.value = false
  }
  function step(delta = 1) {
    index.value = Math.max(0, Math.min(index.value + delta, frames.value.length - 1))
  }
  function play() {
    if (!frames.value.length) return
    pause()
    if (atEnd.value) index.value = 0
    playing.value = true
    timer = setInterval(() => {
      step()
      if (atEnd.value) pause()
    }, 1100 - speed.value * 100)
  }
  function load(next: T[], autoplay = true) {
    pause()
    frames.value = next
    index.value = 0
    if (autoplay) play()
  }
  watch(speed, () => { if (playing.value) play() })
  onScopeDispose(pause)

  return { frames, index, playing, speed, current, atEnd, play, pause, step, load }
}
