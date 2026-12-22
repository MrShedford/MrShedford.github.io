import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { galleryQuery, portfolioQuery, ramblingsQuery, ravingsQuery, siteQuery } from '@/lib/queries'
import { latestEntries } from '@/lib/entries'
import { formatRange } from '@/lib/timeline'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { EntryList } from '@/components/EntryList'
import { Icon } from '@/components/Icon'
import { Prose } from '@/components/Prose'
import { ResponsiveImage } from '@/components/ResponsiveImage'
import styles from './HomePage.module.scss'

/** An introduction, then the latest from each part of the site. The name is in RootLayout. */
export function HomePage() {
  const { data: site } = useSuspenseQuery(siteQuery)
  const { data: posts } = useSuspenseQuery(ramblingsQuery)
  const { data: reviews } = useSuspenseQuery(ravingsQuery)
  const { data: timeline } = useSuspenseQuery(portfolioQuery)
  const { data: photos } = useSuspenseQuery(galleryQuery)
  useDocumentTitle()

  const entries = latestEntries(posts, reviews, 6)
  const work = timeline.filter((entry) => entry.kind === 'job').slice(0, 3)

  return (
    <>
      <div className={styles.intro}>
        {site.introHtml ? <Prose html={site.introHtml} className={styles.introText} /> : null}
        {site.portrait ? (
          <ResponsiveImage
            image={site.portrait.image}
            alt={site.portrait.alt}
            sizes="180px"
            className={styles.portrait}
            eager
          />
        ) : null}
      </div>

      {entries.length > 0 ? (
        <Section
          id="recently"
          title="Recently"
          more={
            <>
              <Link to="/blog">Blog</Link>
              <Link to="/reviews">Reviews</Link>
            </>
          }
        >
          <EntryList entries={entries} showYear />
        </Section>
      ) : null}

      {photos.length > 0 ? (
        <Section id="photos" title="Photos" more={<Link to="/gallery">Gallery</Link>}>
          <ul className={styles.photos}>
            {photos.slice(0, 3).map((photo) => (
              // Growing by aspect ratio gives every photo the same height, uncropped.
              <li key={photo.id} style={{ flexGrow: photo.image.width / photo.image.height }}>
                <Link to="/gallery" search={{ photo: photo.id }}>
                  <ResponsiveImage image={photo.image} alt={photo.title} sizes="(min-width: 640px) 340px, 55vw" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {work.length > 0 ? (
        <Section id="work" title="Work" more={<Link to="/portfolio">Portfolio</Link>}>
          <ol className={styles.work}>
            {work.map((entry) => (
              <li key={entry.slug}>
                <h3>
                  <Link to="/portfolio" hash={entry.slug}>
                    {entry.title}
                  </Link>
                </h3>
                <p>
                  {entry.org ? <span>{entry.org}</span> : null} <span>{formatRange(entry)}</span>
                </p>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}
    </>
  )
}

type SectionProps = { id: string; title: string; more: ReactNode; children: ReactNode }

function Section({ id, title, more, children }: SectionProps) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={styles.sectionHead}>
        <h2 id={id}>{title}</h2>
        <p className={styles.more}>
          {more} <Icon name="arrowRight" size={16} />
        </p>
      </div>
      {children}
    </section>
  )
}
