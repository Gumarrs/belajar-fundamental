export interface Frame {
  values: number[]
  /** Indeks yang sedang dibandingkan/dikunjungi. */
  active: number[]
  /** Indeks yang sudah final/ditemukan. */
  done: number[]
  message: string
}
