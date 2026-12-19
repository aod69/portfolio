import type { Post } from '../lib/posts'

// Couverture générée quand un contenu n'a pas d'image : une tuile aux couleurs du produit.
const PRODUCTS: Record<string, { abbr: string; bg: string; fg: string }> = {
  'power apps': { abbr: 'Apps', bg: '#7b2a8f', fg: '#ffffff' },
  'power automate': { abbr: 'Flow', bg: '#1f5fd6', fg: '#ffffff' },
  'power bi': { abbr: 'BI', bg: '#f0c419', fg: '#1a1400' },
  dataverse: { abbr: 'DV', bg: '#0f7a43', fg: '#ffffff' },
  'power pages': { abbr: 'Pages', bg: '#6b3fd1', fg: '#ffffff' },
  sharepoint: { abbr: 'SP', bg: '#03787c', fg: '#ffffff' },
  alm: { abbr: 'ALM', bg: '#334155', fg: '#ffffff' },
  'copilot studio': { abbr: 'AI', bg: '#0e7490', fg: '#ffffff' },
}

export default function PostCover({ post, size = 'card' }: { post: Post; size?: 'card' | 'hero' }) {
  if (post.cover) {
    return <img src={post.cover} alt="" className="w-full aspect-video object-cover bg-surface-2" loading="lazy" />
  }
  const p = PRODUCTS[post.tag.toLowerCase()] ?? { abbr: post.tag.slice(0, 3) || 'PP', bg: 'var(--accent)', fg: 'var(--on-accent)' }
  const tile = size === 'hero' ? 'w-24 h-24 text-2xl rounded-3xl' : 'w-16 h-16 text-base rounded-2xl'
  return (
    <div className={`relative w-full ${size === 'hero' ? 'aspect-[21/9]' : 'aspect-video'} bg-surface-2 grid-bg overflow-hidden flex flex-col items-center justify-center gap-3`} aria-hidden="true">
      <span className="absolute -right-10 -bottom-16 w-56 h-56 rounded-full border border-line" />
      <span className="absolute -left-12 -top-14 w-40 h-40 rounded-full border border-line" />
      <span className={`relative ${tile} font-display font-bold flex items-center justify-center shadow-sm`} style={{ background: p.bg, color: p.fg }}>
        {p.abbr}
      </span>
      {post.tag && <span className="relative text-xs font-semibold uppercase tracking-[0.12em] text-subtle">{post.tag}</span>}
    </div>
  )
}
