import type { ReactNode } from 'react'
import styles from './PageHeader.module.scss'

type Props = {
  title: string
  children?: ReactNode
}

export function PageHeader({ title, children }: Props) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      {children ? <p className={styles.intro}>{children}</p> : null}
    </header>
  )
}
