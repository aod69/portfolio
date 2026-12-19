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
  application: 'bg-blue-50 text-blue-900',
  astuce: 'bg-teal-50 text-teal-800',
  tutoriel: 'bg-orange-50 text-orange-800',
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
