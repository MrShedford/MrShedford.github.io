import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation, useMatchRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { siteQuery } from '@/lib/queries'
import { useTheme } from '@/hooks/useTheme'
import { Icon } from '@/components/Icon'
import styles from './RootLayout.module.scss'

const NAV = [
  { to: '/blog', label: 'Blog' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/gallery', label: 'Gallery' },
] as const

export function RootLayout() {
  const { data: site } = useSuspenseQuery(siteQuery)
  const [theme, toggleTheme] = useTheme()
  const isHome = Boolean(useMatchRoute()({ to: '/' }))
  const mainRef = useRef<HTMLElement>(null)
  const pathname = useLocation({ select: (location) => location.pathname })
  const lastPath = useRef(pathname)

  // Client-side navigation leaves focus on a link that may be gone. Move it to
  // the new page, so keyboard and screen reader users start at its content.
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>

      <header className={styles.header}>
        {/* On the home page the name is the page's heading; elsewhere it's the way back. */}
        {isHome ? (
          <h1 className={styles.brand}>{site.name}</h1>
        ) : (
          <Link to="/" className={styles.brand}>
            {site.name}
          </Link>
        )}

        <nav className={styles.nav} aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className={styles.themeToggle}
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div>
          <p className={styles.tagline}>{site.tagline}</p>
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
        {site.socials.length > 0 ? (
          <ul className={styles.socials}>
            {site.socials.map((social) => (
              <li key={social.url}>
                <a href={social.url} rel="me">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </footer>
    </div>
  )
}
