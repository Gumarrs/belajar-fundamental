import { challenges } from './coding'
import { sqlChallenges } from './sql'
import { dateKey, hashString } from '../../lib/utils/date'

export { challenges, sqlChallenges }
export const challengeMap = new Map(challenges.map(c => [c.id, c]))

/** Soal harian: sama sepanjang hari, berganti tiap tanggal. */
export function dailyChallenge(now = Date.now()) {
  return challenges[hashString(dateKey(now)) % challenges.length]!
}
