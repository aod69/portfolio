import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { content, type Content, type Lang } from '../content'

interface LangState {
  lang: Lang
  setLang: (l: Lang) => void
  c: Content
}

const LangContext = createContext<LangState>({ lang: 'fr', setLang: () => {}, c: content.fr })

function initialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl === 'en' || fromUrl === 'fr') return fromUrl
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    // stockage indisponible : français par défaut
  }
  return 'fr'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const c = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.meta.description)
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // ignoré
    }
  }, [lang, c])

  return <LangContext.Provider value={{ lang, setLang, c }}>{children}</LangContext.Provider>
}

/** Titre de l'onglet ; par défaut, le titre du site dans la langue choisie. */
export function useTitle(title?: string) {
  const { c } = useLang()
  useEffect(() => {
    document.title = title ?? c.meta.title
  }, [title, c])
}

export function useLang() {
  return useContext(LangContext)
}
