import { useRef } from 'react'
import type { TimelineEntry } from '@/content/types'
import { formatRange, groupByYear } from '@/lib/timeline'
import { useTimelineScroll } from '@/hooks/useTimelineScroll'
import { ResponsiveImage } from './ResponsiveImage'
import { DraftBadge, KindBadge } from './Badge'
import { Prose } from './Prose'
import { Icon } from './Icon'
import styles from './Timeline.module.scss'

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const active = useTimelineScroll(containerRef, [entries])

  return (
    <div ref={containerRef} className={styles.timeline}>
      <div className={styles.track} aria-hidden="true" />
      <div className={styles.progress} aria-hidden="true" />
      {groupByYear(entries).map((group) => (
        <section key={group.year} className={styles.group} aria-labelledby={`year-${group.year}`}>
          <h2 id={`year-${group.year}`} className={styles.year}>
            {group.year}
          </h2>
          <ol className={styles.entries}>
            {group.entries.map((entry) => (
              <Entry key={entry.slug} entry={entry} active={entry.slug === active} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}

function Entry({ entry, active }: { entry: TimelineEntry; active: boolean }) {
  return (
    <li className={styles.entry} id={entry.slug} data-entry={entry.slug} data-active={active || undefined}>
      <h3 className={styles.title}>{entry.title}</h3>
      {entry.org || entry.location ? (
        <p className={styles.org}>{[entry.org, entry.location].filter(Boolean).join(', ')}</p>
      ) : null}
      <p className={styles.meta}>
        <KindBadge kind={entry.kind} />
        <span>{formatRange(entry)}</span>
        {entry.draft ? <DraftBadge /> : null}
      </p>
      {entry.summary ? <p className={styles.summary}>{entry.summary}</p> : null}
      {entry.image ? (
        <ResponsiveImage
          image={entry.image}
          alt=""
          sizes="(min-width: 900px) 640px, 100vw"
          className={styles.image}
        />
      ) : null}
      {entry.html.trim() ? <Prose html={entry.html} className={styles.prose} /> : null}
      {entry.link ? (
        <a href={entry.link} className={styles.link}>
          Visit<span className="visually-hidden"> {entry.title}</span>
          <Icon name="external" size={16} />
        </a>
      ) : null}
    </li>
  )
}
