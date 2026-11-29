import type { Frame } from './types'

const frame = (values: number[], message: string, active: number[] = [], done: number[] = []): Frame =>
  ({ values: [...values], active, done, message })

/** Penelusuran linear (array, linked list, stack, queue). */
export function linearSearch(values: number[], target: number): Frame[] {
  const frames: Frame[] = []
  for (let i = 0; i < values.length; i++) {
    frames.push(frame(values, `Periksa indeks ${i}: ${values[i]}`, [i]))
    if (values[i] === target) {
      frames.push(frame(values, `${target} ditemukan di indeks ${i}`, [], [i]))
      return frames
    }
  }
  frames.push(frame(values, `${target} tidak ditemukan`))
  return frames
}

export function insertAt(values: number[], index: number, value: number): Frame[] {
  const i = Math.max(0, Math.min(index, values.length))
  const next = [...values]
  const frames = [frame(next, `Sisipkan ${value} pada indeks ${i}`, i < next.length ? [i] : [])]
  next.splice(i, 0, value)
  frames.push(frame(next, `${value} masuk; elemen setelahnya bergeser`, [], [i]))
  return frames
}

export function removeAt(values: number[], index: number): Frame[] {
  if (index < 0 || index >= values.length) return [frame(values, 'Indeks di luar jangkauan')]
  const next = [...values]
  const frames = [frame(next, `Hapus ${next[index]} pada indeks ${index}`, [index])]
  next.splice(index, 1)
  frames.push(frame(next, 'Elemen dihapus'))
  return frames
}

/** Insert ke min-heap (array) beserta proses sift-up. */
export function heapPush(heap: number[], value: number): Frame[] {
  const a = [...heap, value]
  let i = a.length - 1
  const frames = [frame(a, `Tambahkan ${value} di akhir`, [i])]
  while (i > 0) {
    const p = (i - 1) >> 1
    frames.push(frame(a, `Bandingkan dengan parent ${a[p]}`, [i, p]))
    if (a[p]! <= a[i]!) break
    ;[a[i], a[p]] = [a[p]!, a[i]!]
    i = p
    frames.push(frame(a, 'Naik satu level', [i]))
  }
  frames.push(frame(a, 'Sifat min-heap terpenuhi', [], [i]))
  return frames
}

/** Ambil minimum dari min-heap beserta proses sift-down. */
export function heapPop(heap: number[]): Frame[] {
  if (!heap.length) return [frame(heap, 'Heap kosong')]
  const a = [...heap]
  const frames = [frame(a, `Ambil minimum ${a[0]}`, [0])]
  const last = a.pop()!
  if (a.length) {
    a[0] = last
    frames.push(frame(a, `Pindahkan ${last} ke akar`, [0]))
    let i = 0
    for (;;) {
      let min = i
      for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c]! < a[min]!) min = c
      if (min === i) break
      ;[a[i], a[min]] = [a[min]!, a[i]!]
      frames.push(frame(a, 'Turun ke anak yang lebih kecil', [i, min]))
      i = min
    }
  }
  frames.push(frame(a, 'Sifat min-heap terpenuhi'))
  return frames
}

export function buildHeap(values: number[]): number[] {
  return values.reduce<number[]>((h, v) => heapPush(h, v).at(-1)!.values, [])
}
