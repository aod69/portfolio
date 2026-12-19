import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { profile } from '../content'
import { useTheme } from '../lib/theme'

const NAV = [
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#realisations', label: 'Réalisations' },
  { href: '/ressources', label: 'Ressources' },
  { href: '/#parcours', label: 'Parcours' },
  { href: '/#contact', label: 'Contact' },
]

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Passer au thème clair' : 'Passer au thème sombre'}
      title={dark ? 'Thème clair' : 'Thème sombre'}
      className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-muted hover:text-ink hover:bg-surface-2"
    >
      {dark ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      )}
    </button>
  )
}

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  useEffect(() => setOpen(false), [pathname, hash])

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollManager />
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-surface text-ink px-4 py-2 rounded-lg">
        Aller au contenu
      </a>

      <header className="sticky top-0 z-40 bg-bg/85 backdrop-blur-md border-b border-line">
        <nav className="max-w-[1160px] mx-auto px-6 h-[72px] flex items-center justify-between gap-4" aria-label="Navigation principale">
          <Link to="/" className="flex items-center gap-3 no-underline text-ink" aria-label={`${profile.name}, accueil`}>
            <span className="w-10 h-10 rounded-xl bg-accent text-on-accent font-display font-bold text-[15px] flex items-center justify-center" aria-hidden="true">
              ED
            </span>
            <span className="font-display font-bold text-lg hidden sm:inline">{profile.name}</span>
          </Link>

          <div className="flex items-center gap-1 md:gap-2">
            <div className="hidden md:flex items-center gap-1 text-[15px] font-medium">
              {NAV.map((item) => (
                <Link key={item.href} to={item.href} className="px-3 py-2 rounded-lg text-muted hover:text-ink hover:bg-surface-2 no-underline">
                  {item.label}
                </Link>
              ))}
            </div>
            <ThemeToggle />
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="hidden sm:inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-on-accent px-4 h-11 rounded-xl font-semibold text-[15px] no-underline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
                </svg>
                CV
              </a>
            )}
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-line text-ink"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>
        {open && (
          <div id="menu-mobile" className="md:hidden border-t border-line bg-bg px-6 py-3 flex flex-col">
            {NAV.map((item) => (
              <Link key={item.href} to={item.href} className="py-3 text-ink font-medium no-underline border-b border-line last:border-0">
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {profile.availability && (
        <div className="border-b border-line bg-accent-soft">
          <p className="max-w-[1160px] mx-auto px-6 py-2.5 text-sm text-accent-ink flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {profile.availability}
            </span>
            <Link to="/#contact" className="font-semibold text-accent-ink underline-offset-4 hover:underline">
              Échangeons →
            </Link>
          </p>
        </div>
      )}

      <main id="contenu" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-bg text-subtle text-sm">
        <div className="max-w-[1160px] mx-auto px-6 py-8 flex flex-wrap justify-between gap-4">
          <span>© {new Date().getFullYear()} {profile.name} · Pau, France</span>
          <div className="flex flex-wrap gap-5">
            <Link to="/ressources" className="text-muted hover:text-ink no-underline">Ressources</Link>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink no-underline">LinkedIn</a>
            )}
            <a href={`mailto:${profile.email}`} className="text-muted hover:text-ink no-underline">{profile.email}</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
