import type { Challenge } from '../../types'

export type CodeLang = 'javascript' | 'python'

export function starterCode(c: Challenge, lang: CodeLang): string {
  if (c.starter) return c.starter[lang]
  const args = c.params.join(', ')
  return lang === 'python'
    ? `def ${c.fn}(${args}):\n    # tulis solusimu di sini\n    pass\n`
    : `function ${c.fn}(${args}) {\n  // tulis solusimu di sini\n}\n`
}
