<script setup lang="ts">
import { useSettings } from '~/composables/useSettings'
import { useTheme } from '~/composables/useTheme'
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker'
import type { Language } from '~~/types'

const model = defineModel<string>({ required: true })
const props = withDefaults(defineProps<{ language: Language; height?: string }>(), { height: '420px' })
const emit = defineEmits<{ run: [] }>()

const el = ref<HTMLDivElement>()
const failed = ref(false)
const settings = useSettings()
const { isDark } = useTheme()
const monacoTheme = () => (isDark.value ? 'vs-dark' : 'vs')
let editor: any = null
let monaco: any = null
let disposed = false

onMounted(async () => {
  try {
    ;(self as any).MonacoEnvironment = {
      getWorker: (_: string, label: string) =>
        label === 'javascript' || label === 'typescript' ? new TsWorker() : new EditorWorker()
    }
    monaco = await import('monaco-editor')
    if (disposed || !el.value) return
    editor = monaco.editor.create(el.value, {
      value: model.value,
      language: props.language,
      theme: monacoTheme(),
      automaticLayout: true,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: settings.value.fontSize,
      tabSize: props.language === 'python' ? 4 : 2
    })
    editor.onDidChangeModelContent(() => { model.value = editor.getValue() })
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => emit('run'))
  } catch (e) {
    console.error(e)
    failed.value = true
  }
})

watch(model, (value) => {
  if (editor && editor.getValue() !== value) editor.setValue(value)
})
watch(() => props.language, (lang) => {
  if (!editor) return
  monaco.editor.setModelLanguage(editor.getModel(), lang)
  editor.getModel().updateOptions({ tabSize: lang === 'python' ? 4 : 2 })
})
watch(isDark, () => monaco?.editor.setTheme(monacoTheme()))
watch(() => settings.value.fontSize, fontSize => editor?.updateOptions({ fontSize }))
onBeforeUnmount(() => {
  disposed = true
  editor?.getModel()?.dispose()
  editor?.dispose()
})
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-line bg-surface">
    <template v-if="failed">
      <p class="border-b border-line bg-amber-50 px-3 py-1 text-xs text-amber-800">Monaco gagal dimuat, memakai editor teks biasa.</p>
      <textarea v-model="model" spellcheck="false" class="w-full p-3 font-mono text-sm outline-none" :style="{ height }" />
    </template>
    <div v-else ref="el" :style="{ height }" />
  </div>
</template>
