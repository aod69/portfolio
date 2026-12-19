// Lit automatiquement tous les fichiers Markdown du dossier src/posts.
// Pour ajouter un contenu : crée un nouveau fichier .md dans ce dossier (voir _modele.md).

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
}

export const TYPE_LABELS: Record<PostType, string> = {
  application: 'Application',
  astuce: 'Astuce',
  tutoriel: 'Tutoriel',
}

export const TYPE_STYLES: Record<PostType, string> = {
  application: 'bg-accent-soft text-accent-ink',
  astuce: 'bg-teal-500/15 text-teal-800 dark:text-teal-200',
  tutoriel: 'bg-orange-500/15 text-orange-800 dark:text-orange-200',
}

const files = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parse(path: string, raw: string): Post | null {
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

export const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .filter((p): p is Post => p !== null && !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

const PLURAL: Record<PostType, string> = { application: 'Applications', astuce: 'Astuces', tutoriel: 'Tutoriels' }

/** Filtres par type : « Tout » puis chaque type présent. */
export function typeOptions(list: Post[]) {
  const types = (['application', 'astuce', 'tutoriel'] as PostType[]).filter((t) => list.some((p) => p.type === t))
  return [
    { value: 'tout', label: 'Tout', count: list.length },
    ...types.map((t) => ({ value: t, label: PLURAL[t], count: list.filter((p) => p.type === t).length })),
  ]
}

/** Filtres par technologie (le champ tag des fichiers). */
export function tagOptions(list: Post[]) {
  const tags = [...new Set(list.map((p) => p.tag).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'))
  return [{ value: 'toutes', label: 'Toutes' }, ...tags.map((t) => ({ value: t, label: t }))]
}

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

export function readingTime(post: Post): number {
  const words = post.content.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function relatedPosts(post: Post, limit = 3): Post[] {
  const score = (p: Post) => (p.tag && p.tag === post.tag ? 2 : 0) + (p.type === post.type ? 1 : 0)
  return posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
}

export function formatDate(iso: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}
