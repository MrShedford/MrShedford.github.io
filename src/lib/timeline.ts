import type { TimelineEntry } from '../content/types.ts'
import { isTimelineKind, type TimelineKind } from '../content/taxonomy.ts'
import { formatMonth, yearOf } from './format.ts'

export type PortfolioSearch = {
  kind?: TimelineKind
}

export function parsePortfolioSearch(search: Record<string, unknown>): PortfolioSearch {
  return isTimelineKind(search.kind) ? { kind: search.kind } : {}
}

/** "Mar 2024 – Present", "Jan 2021 – Feb 2024", or just "Jun 2023". */
export function formatRange(entry: Pick<TimelineEntry, 'date' | 'endDate' | 'ongoing'>): string {
  const start = formatMonth(entry.date)
  if (entry.ongoing) return `${start} – Present`
  if (!entry.endDate) return start
  const end = formatMonth(entry.endDate)
  return end === start ? start : `${start} – ${end}`
}

export type YearGroup<T> = { year: string; entries: T[] }

/**
 * Groups entries under the year they started. Entries are expected
 * newest-first, as the pipeline writes them.
 */
export function groupByYear<T extends { date: string }>(entries: readonly T[]): YearGroup<T>[] {
  const groups: YearGroup<T>[] = []
  for (const entry of entries) {
    const year = yearOf(entry.date)
    const last = groups.at(-1)
    if (last?.year === year) last.entries.push(entry)
    else groups.push({ year, entries: [entry] })
  }
  return groups
}
