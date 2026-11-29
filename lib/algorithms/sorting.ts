import type { Frame } from './types'

export type SortName = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick'

export const sortInfo: Record<SortName, { label: string; best: string; average: string; worst: string; space: string }> = {
  bubble: { label: 'Bubble Sort', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  selection: { label: 'Selection Sort', best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  insertion: { label: 'Insertion Sort', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  merge: { label: 'Merge Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
  quick: { label: 'Quick Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' }
}

export function sortFrames(name: SortName, input: number[]): Frame[] {
  const a = [...input]
  const n = a.length
  const done = new Set<number>()
  const frames: Frame[] = []
  const snap = (message: string, active: number[] = []) => frames.push({ values: [...a], active, done: [...done], message })
  const swap = (i: number, j: number) => {
    ;[a[i], a[j]] = [a[j]!, a[i]!]
    snap(`Tukar ${a[j]} dan ${a[i]}`, [i, j])
  }
  snap('Data awal')

  if (name === 'bubble') {
    for (let i = 0; i < n - 1; i++) {
      let swapped = false
      for (let j = 0; j < n - 1 - i; j++) {
        snap(`Bandingkan ${a[j]} dan ${a[j + 1]}`, [j, j + 1])
        if (a[j]! > a[j + 1]!) { swap(j, j + 1); swapped = true }
      }
      done.add(n - 1 - i)
      if (!swapped) break
    }
  } else if (name === 'selection') {
    for (let i = 0; i < n - 1; i++) {
      let min = i
      for (let j = i + 1; j < n; j++) {
        snap(`Minimum sementara ${a[min]}, periksa ${a[j]}`, [min, j])
        if (a[j]! < a[min]!) min = j
      }
      if (min !== i) swap(i, min)
      done.add(i)
    }
  } else if (name === 'insertion') {
    for (let i = 1; i < n; i++) {
      snap(`Sisipkan ${a[i]} ke bagian terurut`, [i])
      for (let j = i; j > 0 && a[j - 1]! > a[j]!; j--) swap(j - 1, j)
    }
  } else if (name === 'merge') {
    const merge = (lo: number, hi: number) => {
      if (hi - lo < 2) return
      const mid = (lo + hi) >> 1
      merge(lo, mid)
      merge(mid, hi)
      const left = a.slice(lo, mid)
      const right = a.slice(mid, hi)
      let i = 0, j = 0, k = lo
      while (i < left.length || j < right.length) {
        const takeLeft = j >= right.length || (i < left.length && left[i]! <= right[j]!)
        a[k] = takeLeft ? left[i++]! : right[j++]!
        snap(`Gabungkan rentang ${lo}..${hi - 1}: tulis ${a[k]}`, [k])
        k++
      }
    }
    merge(0, n)
  } else {
    const quick = (lo: number, hi: number) => {
      if (lo > hi) return
      if (lo === hi) { done.add(lo); return }
      const pivot = a[hi]!
      let i = lo
      for (let j = lo; j < hi; j++) {
        snap(`Pivot ${pivot}: periksa ${a[j]}`, [j, hi])
        if (a[j]! < pivot) { if (i !== j) swap(i, j); i++ }
      }
      if (i !== hi) swap(i, hi)
      done.add(i)
      quick(lo, i - 1)
      quick(i + 1, hi)
    }
    quick(0, n - 1)
  }

  for (let i = 0; i < n; i++) done.add(i)
  snap('Selesai: data terurut')
  return frames
}
