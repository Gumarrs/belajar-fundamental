<script setup lang="ts">
import '@xterm/xterm/css/xterm.css'

const props = defineProps<{ output: string; error?: string | null }>()
const el = ref<HTMLDivElement>()
let term: any = null
let observer: ResizeObserver | null = null
let disposed = false

function render() {
  if (!term) return
  const crlf = (s: string) => s.replace(/\r?\n/g, '\r\n')
  let text = '\x1bc' + crlf(props.output)
  if (props.error) text += `\x1b[31m${crlf(props.error)}\x1b[0m`
  term.write(text)
}

onMounted(async () => {
  const [{ Terminal }, { FitAddon }] = await Promise.all([import('@xterm/xterm'), import('@xterm/addon-fit')])
  if (disposed || !el.value) return
  term = new Terminal({
    disableStdin: true,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13,
    theme: { background: '#FFFFFF', foreground: '#0F172A', cursor: '#FFFFFF', selectionBackground: '#BFDBFE' }
  })
  const fit = new FitAddon()
  term.loadAddon(fit)
  term.open(el.value)
  fit.fit()
  observer = new ResizeObserver(() => fit.fit())
  observer.observe(el.value)
  render()
})
watch(() => [props.output, props.error], render)
onBeforeUnmount(() => {
  disposed = true
  observer?.disconnect()
  term?.dispose()
})
</script>

<template>
  <div class="rounded-lg border border-line bg-surface p-2">
    <div ref="el" class="h-52" aria-label="Output program" />
  </div>
</template>
