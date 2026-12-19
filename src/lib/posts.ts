// Lit automatiquement les fichiers Markdown :
// - src/posts/*.md      → version française (obligatoire)
// - src/posts/en/*.md   → traduction anglaise (facultative, même nom de fichier)
// Pour ajouter un contenu : voir src/posts/_modele.md.

import type { Content, Lang } from '../content'

export type PostType = 'application' | 'astuce' | 'tutoriel'

export interface Post {
  slug: string
  type: PostType
  tag: string
  title: string
  excerpt: string
  date: string
  cover: string
  demo: string
  draft: boolean
  content: string
  translated: boolean // false si la version anglaise manque et que le français est affiché
}

export const TYPE_STYLES: Record<PostType, string> = {
  application: 'bg-accent-soft text-accent-ink',
  astuce: 'bg-teal-500/15 text-teal-800 dark:text-teal-200',
  tutoriel: 'bg-orange-500/15 text-orange-800 dark:text-orange-200',
}

const frFiles = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const enFiles = import.meta.glob('../posts/en/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parse(path: string, raw: string): Omit<Post, 'translated'> | null {
  const fileName = path.split('/').pop()!.replace(/\.md$/, '')
  if (fileName.startsWith('_')) return null // les fichiers commençant par _ sont ignorés (modèles)

  const match = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  let body = raw
  if (match) {
    body = match[2]
    for (const line of match[1].split('\n')) {
      const i = line.indexOf(':')
      if (i === -1) continue
      const key = line.slice(0, i).trim()
      let value = line.slice(i + 1).trim()
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1)
      }
      meta[key] = value
    }
  }

  const type = (['application', 'astuce', 'tutoriel'].includes(meta.type) ? meta.type : 'astuce') as PostType
  return {
    slug: fileName,
    type,
    tag: meta.tag ?? '',
    title: meta.title ?? fileName,
    excerpt: meta.excerpt ?? '',
    date: meta.date ?? '',
    cover: meta.cover ?? '',
    demo: meta.demo ?? '',
    draft: meta.draft === 'true',
    content: body.trim(),
  }
}

function load(files: Record<string, string>) {
  const map = new Map<string, Omit<Post, 'translated'>>()
  for (const [path, raw] of Object.entries(files)) {
    const p = parse(path, raw)
    if (p) map.set(p.slug, p)
  }
  return map
}

const frPosts = load(frFiles)
const enPosts = load(enFiles)

const byLang: Record<Lang, Post[]> = {
  fr: [...frPosts.values()].map((p) => ({ ...p, translated: true })),
  en: [...frPosts.values()].map((p) => {
    const t = enPosts.get(p.slug)
    // Le type, la date, le tag et l'état publié restent ceux du fichier français.
    return t
      ? { ...p, title: t.title, excerpt: t.excerpt, content: t.content, cover: t.cover || p.cover, demo: t.demo || p.demo, translated: true }
      : { ...p, translated: false }
  }),
}
for (const l of ['fr', 'en'] as Lang[]) {
  byLang[l] = byLang[l].filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date))
}

export function getPosts(lang: Lang): Post[] {
  return byLang[lang]
}

export function getPost(lang: Lang, slug: string): Post | undefined {
  return byLang[lang].find((p) => p.slug === slug)
}

export function readingTime(post: Post): number {
  const words = post.content.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function relatedPosts(lang: Lang, post: Post, limit = 3): Post[] {
  const score = (p: Post) => (p.tag && p.tag === post.tag ? 2 : 0) + (p.type === post.type ? 1 : 0)
  return byLang[lang]
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
}

/** Filtres par type : « Tout » puis chaque type présent. */
export function typeOptions(list: Post[], c: Content) {
  const types = (['application', 'astuce', 'tutoriel'] as PostType[]).filter((t) => list.some((p) => p.type === t))
  return [
    { value: 'tout', label: c.ui.all, count: list.length },
    ...types.map((t) => ({ value: t, label: c.ui.typesPlural[t], count: list.filter((p) => p.type === t).length })),
  ]
}

/** Filtres par technologie (le champ tag des fichiers). */
export function tagOptions(list: Post[], c: Content) {
  const tags = [...new Set(list.map((p) => p.tag).filter(Boolean))].sort((a, b) => a.localeCompare(b))
  return [{ value: 'toutes', label: c.ui.allTech }, ...tags.map((t) => ({ value: t, label: t }))]
}

export function formatDate(iso: string, lang: Lang): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
