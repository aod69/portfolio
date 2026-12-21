import { Link } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import { formatDate, readingTime, TYPE_STYLES, type Post } from '../lib/posts'
import PostCover from './PostCover'

export default function PostCard({ post, compact = false }: { post: Post; compact?: boolean }) {
  const { lang, c } = useLang()
  return (
    <article className="group relative bg-surface border border-line rounded-2xl overflow-hidden flex flex-col transition-colors hover:border-accent/60">
      {!compact && <PostCover post={post} />}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex flex-wrap gap-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${TYPE_STYLES[post.type]}`}>{c.ui.types[post.type]}</span>
          {post.tag && <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface-2 text-muted">{post.tag}</span>}
        </div>
        <h3 className="text-xl font-bold leading-snug">
          <Link to={`/ressources/${post.slug}/`} className="text-ink no-underline after:absolute after:inset-0 group-hover:text-accent">
            {post.title}
          </Link>
        </h3>
        <p className="text-[15px] leading-relaxed text-muted line-clamp-3">{post.excerpt}</p>
        <div className="mt-auto pt-4 border-t border-line flex items-center justify-between text-sm text-subtle">
          <span>
            {post.date ? `${formatDate(post.date, lang)} · ` : ''}
            {c.ui.minutes(readingTime(post))}
          </span>
          <span className="text-accent transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
        </div>
      </div>
    </article>
  )
}
