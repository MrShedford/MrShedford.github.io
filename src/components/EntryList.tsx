import { Link } from '@tanstack/react-router'
import type { Entry } from '@/lib/entries'
import { formatDay, yearOf } from '@/lib/format'
import { groupByYear } from '@/lib/timeline'
import { DraftBadge } from './Badge'
import styles from './EntryList.module.scss'

/**
 * Blog posts and reviews as a plain dated list. Each line is clickable, via the
 * link's stretched ::after. `showYear` adds the year to anything not from this one.
 */
export function EntryList({ entries, showYear = false }: { entries: readonly Entry[]; showYear?: boolean }) {
  const thisYear = String(new Date().getFullYear())
  return (
    <ol className={styles.list}>
      {entries.map((entry) => (
        <li key={entry.to + entry.slug} className={styles.entry}>
          <time dateTime={entry.date} className={styles.date}>
            {formatDay(entry.date)}
            {showYear && yearOf(entry.date) !== thisYear ? ` ${yearOf(entry.date)}` : null}
          </time>
          <div>
            <h3 className={styles.title}>
              <Link to={entry.to} params={{ slug: entry.slug }} className={styles.link}>
                {entry.title}
              </Link>{' '}
              {entry.draft ? <DraftBadge /> : null}
            </h3>
            {entry.detail ? <p className={styles.detail}>{entry.detail}</p> : null}
          </div>
          {entry.rating ? (
            <p className={styles.rating}>
              <span aria-hidden="true">
                {entry.rating}
                <small>/10</small>
              </span>
              <span className="visually-hidden">{entry.rating} out of 10</span>
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  )
}

export function EntriesByYear({ entries }: { entries: readonly Entry[] }) {
  return groupByYear(entries).map((group) => (
    <section key={group.year} className={styles.year} aria-labelledby={`year-${group.year}`}>
      <h2 id={`year-${group.year}`}>{group.year}</h2>
      <EntryList entries={group.entries} />
    </section>
  ))
}
