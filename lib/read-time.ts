import type { LearningModule } from "@/data/modules"

/**
 * Read time is counted from the lesson text, not typed in by hand, so it
 * cannot drift away from the real length. 200 words a minute is a steady
 * read for technical text.
 *
 * `estimatedTime` on a module stays as the hands-on figure: the time with the
 * exercises done and the tool actually run. It is shown separately.
 */
export const WORDS_PER_MINUTE = 200

export function countWords(text: string): number {
  return (text.match(/[A-Za-z0-9\u2019']+/g) ?? []).length
}

export function moduleWordCount(mod: Pick<LearningModule, "sections">): number {
  return (mod.sections ?? []).reduce(
    (total, section) => total + countWords(section.content) + countWords(section.exercise ?? ""),
    0,
  )
}

export function readMinutes(mod: Pick<LearningModule, "sections">): number {
  return Math.max(1, Math.round(moduleWordCount(mod) / WORDS_PER_MINUTE))
}

function minutesFromLabel(label: string): number | null {
  const match = label.trim().match(/^(\d+)\s*min/i)
  return match ? Number(match[1]) : null
}

/** "7 min read", with the hands-on time after it when that is clearly longer. */
export function timingLabel(mod: Pick<LearningModule, "sections" | "estimatedTime">): string {
  const read = readMinutes(mod)
  const handsOn = mod.estimatedTime.trim()
  const handsOnMinutes = minutesFromLabel(handsOn)
  const base = `${read} min read`
  if (handsOnMinutes !== null && handsOnMinutes <= read + 1) return base
  return `${base} · ${handsOn} hands-on`
}
