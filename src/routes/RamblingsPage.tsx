import { useSuspenseQuery } from '@tanstack/react-query'
import { ramblingsQuery } from '@/lib/queries'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { PageHeader } from '@/components/PageHeader'
import { postEntry } from '@/lib/entries'
import { EntriesByYear } from '@/components/EntryList'
import styles from './Page.module.scss'

export function RamblingsPage() {
  const { data: posts } = useSuspenseQuery(ramblingsQuery)
  useDocumentTitle('Blog', 'Long-form posts about whatever is on my mind.')

  return (
    <div>
      <PageHeader title="Blog">
        Long-form posts about whatever won't leave my head. No particular topic, no particular
        schedule.
      </PageHeader>

      {posts.length === 0 ? (
        <p className={styles.empty}>Nothing here yet. The first post is brewing.</p>
      ) : (
        <EntriesByYear entries={posts.map(postEntry)} />
      )}
    </div>
  )
}
