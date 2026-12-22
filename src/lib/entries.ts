import type { RamblingMeta, RavingMeta } from '../content/types.ts'

/** A line in a dated list: a blog post or a review, reduced to what the list shows. */
export type Entry = {
  to: '/blog/$slug' | '/reviews/$slug'
  slug: string
  title: string
  date: string
  detail?: string | undefined
  /** Reviews only. */
  rating?: number | undefined
  draft: boolean
}

export function postEntry(post: RamblingMeta): Entry {
  const { slug, title, date, draft } = post
  return { to: '/blog/$slug', slug, title, date, draft, detail: post.summary }
}

export function reviewEntry(review: RavingMeta): Entry {
  const { slug, title, date, draft, rating, subject, creator } = review
  return { to: '/reviews/$slug', slug, title, date, draft, rating, detail: creator ? `${subject} by ${creator}` : subject }
}

export function latestEntries(posts: readonly RamblingMeta[], reviews: readonly RavingMeta[], count: number): Entry[] {
  return [...posts.map(postEntry), ...reviews.map(reviewEntry)]
    .toSorted((a, b) => b.date.localeCompare(a.date))
    .slice(0, count)
}
