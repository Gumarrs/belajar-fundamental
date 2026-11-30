<script setup lang="ts">
import '@xterm/xterm/css/xterm.css'
import { useTheme } from '~/composables/useTheme'

const props = defineProps<{ output: string; error?: string | null }>()
const el = ref<HTMLDivElement>()
const { isDark } = useTheme()
const termTheme = () => isDark.value
  ? { background: '#111A2E', foreground: '#E2E8F0', cursor: '#111A2E', selectionBackground: '#1E40AF' }
  : { background: '#FFFFFF', foreground: '#0F172A', cursor: '#FFFFFF', selectionBackground: '#BFDBFE' }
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
    theme: termTheme()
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
watch(isDark, () => { if (term) term.options.theme = termTheme() })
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
