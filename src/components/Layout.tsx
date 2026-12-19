import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { profile } from '../content'

const NAV = [
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#realisations', label: 'Réalisations' },
  { href: '/ressources', label: 'Ressources' },
  { href: '/#competences', label: 'Compétences' },
  { href: '/#parcours', label: 'Parcours' },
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

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  useEffect(() => setOpen(false), [pathname, hash])

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollManager />
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-white px-4 py-2 rounded-lg">
        Aller au contenu
      </a>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <nav className="max-w-[1160px] mx-auto px-6 py-4 flex items-center justify-between gap-4" aria-label="Navigation principale">
          <Link to="/" className="font-display font-bold text-xl text-ink no-underline">
            {profile.name}
          </Link>
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-300"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <div
            id="menu"
            className={`${open ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-0 right-0 bg-white md:bg-transparent border-b md:border-0 border-slate-200 flex-col md:flex-row gap-1 md:gap-6 px-6 md:px-0 py-4 md:py-0 text-[15px] font-medium md:items-center`}
          >
            {NAV.map((item) => (
              <Link key={item.href} to={item.href} className="py-2 md:py-0 text-slate-700 hover:text-accent no-underline">
                {item.label}
              </Link>
            ))}
            <Link to="/#contact" className="mt-2 md:mt-0 text-center bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-lg no-underline">
              Me contacter
            </Link>
          </div>
        </nav>
      </header>
      <main id="contenu" className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-ink text-slate-400 text-sm">
        <div className="max-w-[1160px] mx-auto px-6 py-8 flex flex-wrap justify-between gap-4">
          <span>© {new Date().getFullYear()} {profile.name} · Pau, France</span>
          <a href={`mailto:${profile.email}`} className="text-slate-300 hover:text-white">
            {profile.email}
          </a>
        </div>
      </footer>
    </div>
  )
}
