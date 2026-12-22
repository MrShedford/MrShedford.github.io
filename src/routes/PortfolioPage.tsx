import { useMemo } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { KIND_LABELS, TIMELINE_KINDS, type TimelineKind } from '@/content/taxonomy'
import { portfolioQuery, siteQuery } from '@/lib/queries'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { PageHeader } from '@/components/PageHeader'
import { FilterChips, type ChipOption } from '@/components/FilterChips'
import { Timeline } from '@/components/Timeline'
import { Icon } from '@/components/Icon'
import pageStyles from './Page.module.scss'

const route = getRouteApi('/portfolio')

export function PortfolioPage() {
  const { data: entries } = useSuspenseQuery(portfolioQuery)
  const { data: site } = useSuspenseQuery(siteQuery)
  const { kind } = route.useSearch()
  const navigate = route.useNavigate()
  useDocumentTitle('Portfolio', 'A timeline of the work, projects and milestones I’m proud of.')

  const visible = useMemo(
    () => (kind ? entries.filter((entry) => entry.kind === kind) : entries),
    [entries, kind],
  )

  const options: ChipOption<TimelineKind>[] = [
    { value: undefined, label: 'Everything', count: entries.length },
    ...TIMELINE_KINDS.filter((k) => entries.some((entry) => entry.kind === k)).map((k) => ({
      value: k,
      label: KIND_LABELS[k],
      count: entries.filter((entry) => entry.kind === k).length,
    })),
  ]

  return (
    <div>
      <PageHeader title="Portfolio">The jobs, projects and study that got me here.</PageHeader>

      <div className={pageStyles.toolbar}>
        <FilterChips
          label="Filter the timeline"
          options={options}
          selected={kind}
          onSelect={(value) =>
            navigate({ search: value ? { kind: value } : {}, replace: true, resetScroll: false })
          }
        />
        {site.portfolioPdf ? (
          <a href={site.portfolioPdf} className={pageStyles.button} download>
            <Icon name="download" size={16} /> PDF version
          </a>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <p className={pageStyles.empty}>Nothing on the timeline yet.</p>
      ) : (
        <Timeline entries={visible} />
      )}
    </div>
  )
}
