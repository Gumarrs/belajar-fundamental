const DAY = 86_400_000
/** Jeda (hari) per kotak Leitner. */
export const intervals = [0, 1, 2, 4, 8, 16]

export function nextReview(box: number, remembered: boolean, now = Date.now()) {
  const next = remembered ? Math.min(box + 1, intervals.length - 1) : 0
  return { box: next, due: now + intervals[next]! * DAY }
}
