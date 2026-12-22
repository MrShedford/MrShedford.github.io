import { raveLabel } from '@/lib/raving'
import styles from './RaveMeter.module.scss'

/** Ten segments filled to the rating, with the verdict in words. */
export function RaveMeter({ rating }: { rating: number }) {
  return (
    <div className={styles.meter}>
      <div className={styles.pips} role="img" aria-label={`Rated ${rating} out of 10`}>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className={i < rating ? styles.pipOn : styles.pip} />
        ))}
      </div>
      <span className={styles.label}>{raveLabel(rating)}</span>
    </div>
  )
}
